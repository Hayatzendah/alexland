import Container from '@components/common/Container';
import SEO from '@components/seo/SEO';
import { pageSEO } from '@components/seo/seoConfig';

const QualityFr = () => {
  return (
    <>
      <SEO {...pageSEO.quality} title="Qualité et Conformité - ALEX LAND" description="Notre engagement envers la sécurité alimentaire, l'assurance qualité et les normes internationales de conformité." />

      {/* Page Header */}
      <section className="text-white py-16" style={{ backgroundColor: '#224434' }}>
        <Container>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4 text-white">Qualité et Conformité</h1>
          <p className="text-lg text-white max-w-2xl" style={{ opacity: 0.9 }}>
            Notre engagement envers la sécurité alimentaire, l'assurance qualité et les normes de conformité internationales.
          </p>
        </Container>
      </section>

      {/* HACCP Section */}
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
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-display font-bold mb-6" style={{ color: '#224434' }}>Approche Basée sur le HACCP</h2>
            <p className="leading-relaxed mb-6" style={{ color: '#224434' }}>
              Tous nos produits sont transformés dans des installations certifiées HACCP suivant les principes de sécurité alimentaire reconnus internationalement. Notre système d'analyse des risques et de maîtrise des points critiques (HACCP) assure une identification et un contrôle systématiques des risques potentiels pour la sécurité alimentaire tout au long du processus de production.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <div className="bg-neutral-sand p-6 rounded-lg">
                <h3 className="text-xl font-display font-semibold mb-4" style={{ color: '#224434' }}>Notre Processus HACCP</h3>
                <ul className="space-y-3" style={{ color: '#224434' }}>
                  <li className="flex items-start">
                    <span className="font-bold mr-2" style={{ color: '#D67030' }}>1.</span>
                    <span><strong>Analyse des Risques :</strong> Identifier les risques biologiques, chimiques et physiques</span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-bold mr-2" style={{ color: '#D67030' }}>2.</span>
                    <span><strong>Points Critiques (CCP) :</strong> Déterminer les étapes critiques nécessitant un contrôle</span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-bold mr-2" style={{ color: '#D67030' }}>3.</span>
                    <span><strong>Limites et Surveillance :</strong> Établir et surveiller les limites critiques</span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-bold mr-2" style={{ color: '#D67030' }}>4.</span>
                    <span><strong>Actions Correctives :</strong> Définir les procédures en cas de déviations</span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-bold mr-2" style={{ color: '#D67030' }}>5.</span>
                    <span><strong>Vérification :</strong> Vérification régulière et révision du système</span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-bold mr-2" style={{ color: '#D67030' }}>6.</span>
                    <span><strong>Documentation :</strong> Tenir des registres et une documentation complets</span>
                  </li>
                </ul>
              </div>
              <div>
                <img
                  src="/images/Untitled design (3).jpg"
                  alt="Assurance Qualité HACCP"
                  className="w-full rounded-lg shadow-md object-cover"
                  style={{ maxHeight: '400px', objectFit: 'cover' }}
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Traceability */}
      <section 
        className="py-16 relative"
        style={{
          background: 'rgba(59, 166, 200, 0.05)',
          marginTop: '-20px',
          marginBottom: '-20px',
          paddingTop: '60px',
          paddingBottom: '60px'
        }}
      >
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-display font-bold mb-6" style={{ color: '#224434' }}>Traçabilité Complète</h2>
            <p className="leading-relaxed mb-6" style={{ color: '#224434' }}>
              Nous maintenons des systèmes de traçabilité complets qui suivent les produits de l'origine de la ferme à travers la transformation, le stockage et l'exportation. Chaque lot est entièrement documenté, permettant une identification rapide des fermes sources, des dates de transformation et de l'historique de manipulation.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h4 className="text-lg font-semibold mb-3" style={{ color: '#224434' }}>De la Ferme à la Transformation</h4>
                <ul className="space-y-2 text-sm" style={{ color: '#224434' }}>
                  <li>• Identification du producteur et registres de la ferme</li>
                  <li>• Date de récolte et emplacement du champ</li>
                  <li>• Documentation de transport</li>
                  <li>• Registres d'inspection à la réception</li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h4 className="text-lg font-semibold mb-3" style={{ color: '#224434' }}>De la Transformation au Port</h4>
                <ul className="space-y-2 text-sm" style={{ color: '#224434' }}>
                  <li>• Numéros de lots de production</li>
                  <li>• Résultats des tests de contrôle qualité</li>
                  <li>• Registres de stockage et de manipulation</li>
                  <li>• Documentation d'expédition et d'exportation</li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Quality Checks */}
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
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-display font-bold mb-6" style={{ color: '#224434' }}>Contrôles de Qualité</h2>
            <p className="leading-relaxed mb-6" style={{ color: '#224434' }}>
              Notre processus de contrôle de qualité à plusieurs étapes garantit que seuls les produits de qualité export atteignent nos clients :
            </p>
            <div className="space-y-4">
              <div className="pl-4" style={{ borderLeft: '4px solid #D67030' }}>
                <h4 className="font-semibold mb-2" style={{ color: '#224434' }}>Inspection des Matières Premières</h4>
                <p className="text-sm" style={{ color: '#224434' }}>
                  Inspection visuelle, tri par taille, élimination des défauts et classement par qualité dès la réception des fermes.
                </p>
              </div>
              <div className="pl-4" style={{ borderLeft: '4px solid #D67030' }}>
                <h4 className="font-semibold mb-2" style={{ color: '#224434' }}>Contrôles de Transformation</h4>
                <p className="text-sm" style={{ color: '#224434' }}>
                  Surveillance de la température, normes d'hygiène, étalonnage de l'équipement et contrôles qualité en cours de processus.
                </p>
              </div>
              <div className="pl-4" style={{ borderLeft: '4px solid #D67030' }}>
                <h4 className="font-semibold mb-2" style={{ color: '#224434' }}>Test du Produit Final</h4>
                <p className="text-sm" style={{ color: '#224434' }}>
                  Apparence, uniformité de la taille, précision du poids, dépistage microbiologique et intégrité de l'emballage.
                </p>
              </div>
              <div className="pl-4" style={{ borderLeft: '4px solid #D67030' }}>
                <h4 className="font-semibold mb-2" style={{ color: '#224434' }}>Vérification Avant Expédition</h4>
                <p className="text-sm" style={{ color: '#224434' }}>
                  Inspection finale avant le chargement du conteneur, vérification de la température et examen de la documentation.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Certifications & Documentation */}
      <section 
        className="py-16 relative"
        style={{
          background: 'rgba(59, 166, 200, 0.05)',
          marginTop: '-20px',
          marginBottom: '-20px',
          paddingTop: '60px',
          paddingBottom: '60px'
        }}
      >
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-display font-bold mb-6" style={{ color: '#224434' }}>Certifications et Documentation</h2>
            <p className="leading-relaxed mb-6" style={{ color: '#224434' }}>
              Nous travaillons avec les systèmes de gestion de la sécurité alimentaire ISO 22000 et les fournisseurs certifiés GlobalG.A.P. le cas échéant. Toute la documentation d'exportation nécessaire est préparée professionnellement et fournie avec chaque expédition.
            </p>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="text-lg font-semibold mb-4" style={{ color: '#224434' }}>Documentation Disponible</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm" style={{ color: '#224434' }}>
                <div>
                  <p className="font-medium mb-2" style={{ color: '#224434' }}>Documents Standards :</p>
                  <ul className="space-y-1">
                    <li>• Certificat d'analyse</li>
                    <li>• Certificat phytosanitaire</li>
                    <li>• Certificat sanitaire</li>
                    <li>• Certificat d'origine</li>
                  </ul>
                </div>
                <div>
                  <p className="font-medium mb-2" style={{ color: '#224434' }}>Sur Demande :</p>
                  <ul className="space-y-1">
                    <li>• Certificats HACCP</li>
                    <li>• Documentation ISO 22000</li>
                    <li>• Rapports d'audit tiers</li>
                    <li>• Certifications supplémentaires</li>
                  </ul>
                </div>
              </div>
              <p className="text-xs mt-4 italic" style={{ color: '#224434' }}>
                * Les certifications et la documentation spécifiques varient selon le produit et la destination. Contactez-nous pour des exigences détaillées.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Continuous Improvement */}
      <section 
        className="py-16 relative text-white"
        style={{
          backgroundColor: '#224434',
          marginTop: '-20px',
          paddingTop: '60px',
          paddingBottom: '60px'
        }}
      >
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-display font-bold mb-6 text-white">Amélioration Continue</h2>
            <p className="leading-relaxed mb-6 text-white" style={{ opacity: 0.9 }}>
              Nous pensons que la qualité n'est pas une destination mais un voyage continu. Notre équipe révise régulièrement les processus, met en œuvre les meilleures pratiques et reste à jour avec l'évolution des normes internationales de sécurité alimentaire.
            </p>
            <div className="p-8 rounded-lg" style={{ backgroundColor: '#D67030' }}>
              <p className="text-lg font-medium mb-4 text-white">
                La qualité est notre priorité et la transparence est notre engagement.
              </p>
              <p className="text-white" style={{ opacity: 0.9 }}>
                Contactez-nous pour en savoir plus sur nos processus d'assurance qualité, nos certifications, ou pour demander une documentation spécifique pour votre marché.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default QualityFr;

