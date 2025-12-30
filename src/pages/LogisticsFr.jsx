import Container from '@components/common/Container';
import SEO from '@components/seo/SEO';
import { pageSEO } from '@components/seo/seoConfig';

const LogisticsFr = () => {
  const incotermsFr = [
    {
      term: 'FOB (Free On Board)',
      description: "Le vendeur livre les marchandises à bord du navire. L'acheteur supporte tous les coûts et risques à partir de ce moment.",
      bestFor: 'Acheteurs ayant des arrangements d\'expédition établis',
    },
    {
      term: 'CIF (Cost, Insurance, Freight)',
      description: 'Le vendeur paie les frais, l\'assurance et le fret jusqu\'au port de destination. Le risque est transféré lorsque les marchandises sont à bord.',
      bestFor: 'Acheteurs préférant un arrangement d\'expédition complet',
    },
    {
      term: 'CFR (Cost and Freight)',
      description: 'Le vendeur paie les frais et le fret jusqu\'à destination. L\'acheteur organise l\'assurance et supporte les risques après le chargement.',
      bestFor: 'Acheteurs gérant leur propre assurance',
    },
    {
      term: 'EXW (Ex Works)',
      description: 'L\'acheteur récupère les marchandises dans les locaux du vendeur et gère toute l\'expédition, les coûts et les risques.',
      bestFor: 'Acheteurs ayant un contrôle total sur l\'expédition',
    },
  ];

  const workflowStepsFr = [
    { step: 1, title: 'Demande et Spécification', description: 'Contactez-nous avec vos exigences en matière de produits, de quantités et de destination' },
    { step: 2, title: 'Devis', description: 'Recevez un devis détaillé incluant les spécifications du produit, les prix et les options d\'Incoterms' },
    { step: 3, title: 'Confirmation de Commande', description: 'Accord sur les termes, confirmation de la commande et organisation du mode de paiement' },
    { step: 4, title: 'Production et Contrôle Qualité', description: 'Les produits sont transformés, testés et préparés selon les spécifications' },
    { step: 5, title: 'Préparation de la Documentation', description: 'Tous les documents d\'exportation sont préparés et vérifiés avec soin' },
    { step: 6, title: 'Chargement du Conteneur et Expédition', description: 'Produits chargés dans des conteneurs à température contrôlée et expédiés' },
    { step: 7, title: 'Livraison et Support', description: 'Suivez l\'expédition et recevez toute la documentation pour le dédouanement' },
  ];

  return (
    <>
      <SEO {...pageSEO.logistics} title="Logistique d'Exportation - ALEX LAND" description="Expédition fiable, Incoterms flexibles et support complet à l'exportation d'Alexandrie à votre destination." />

      {/* Page Header */}
      <section className="text-white py-16" style={{ backgroundColor: '#224434' }}>
        <Container>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4 text-white">Logistique d'Exportation</h1>
          <p className="text-lg text-white max-w-2xl" style={{ opacity: 0.9 }}>
            Expédition fiable, Incoterms flexibles et support complet à l'exportation d'Alexandrie vers votre destination mondiale.
          </p>
        </Container>
      </section>

      {/* Shipping Methods */}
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
        <Container className="relative z-10">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-display font-bold mb-6" style={{ color: '#224434' }}>Méthodes d'Expédition</h2>
            <div className="space-y-6">
              {/* Reefer Containers */}
              <div className="bg-neutral-sand p-6 rounded-lg">
                <h3 className="text-xl font-display font-semibold mb-3" style={{ color: '#224434' }}>
                  🚢 Expédition par Conteneur Frigorifique (Méthode Principale)
                </h3>
                <p className="mb-4" style={{ color: '#224434' }}>
                  Les conteneurs réfrigérés à température contrôlée sont notre principale méthode d'expédition pour les produits surgelés et les produits frais nécessitant une gestion de la chaîne du froid.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-semibold mb-2" style={{ color: '#224434' }}>Produits Surgelés :</p>
                    <ul className="space-y-1" style={{ color: '#224434' }}>
                      <li>• Maintenus à -18°C ou moins</li>
                      <li>• Conteneurs frigorifiques de 20 ou 40 pieds</li>
                      <li>• Surveillance continue de la température</li>
                      <li>• Idéal pour les expéditions longue distance</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold mb-2" style={{ color: '#224434' }}>Produits Frais :</p>
                    <ul className="space-y-1" style={{ color: '#224434' }}>
                      <li>• Température réglée par produit (0-6°C)</li>
                      <li>• Contrôle de l'humidité et de la ventilation</li>
                      <li>• Conteneurs high cube de 40 pieds typiques</li>
                      <li>• Calendriers d'expédition rapides privilégiés</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Air Cargo */}
              <div className="bg-white border-2 border-neutral-border p-6 rounded-lg">
                <h3 className="text-xl font-display font-semibold mb-3" style={{ color: '#224434' }}>
                  ✈️ Fret Aérien (Disponible sur Demande)
                </h3>
                <p className="mb-3" style={{ color: '#224434' }}>
                  Pour les expéditions urgentes, les produits frais de qualité supérieure ou les petites quantités, des options de fret aérien sont disponibles depuis l'aéroport international du Caire.
                </p>
                <p className="text-sm italic" style={{ color: '#224434' }}>
                  * Les tarifs du fret aérien et la disponibilité dépendent de l'itinéraire, de la saison et du type de produit. Contactez-nous pour des besoins spécifiques.
                </p>
              </div>

              {/* Land Transportation */}
              <div className="bg-white border-2 border-neutral-border p-6 rounded-lg">
                <h3 className="text-xl font-display font-semibold mb-3" style={{ color: '#224434' }}>
                  🚛 Transport Terrestre (Expédition par Voie Terrestre)
                </h3>
                <p className="mb-4" style={{ color: '#224434' }}>
                  Pour les destinations régionales et les pays voisins, nous proposons des services de transport terrestre fiables utilisant des camions frigorifiques et des véhicules à température contrôlée.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-semibold mb-2" style={{ color: '#224434' }}>Avantages :</p>
                    <ul className="space-y-1" style={{ color: '#224434' }}>
                      <li>• Rentable pour les expéditions régionales</li>
                      <li>• Délais de transit plus courts pour les destinations proches</li>
                      <li>• Livraison directe à destination</li>
                      <li>• Planification flexible</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold mb-2" style={{ color: '#224434' }}>Adapté pour :</p>
                    <ul className="space-y-1" style={{ color: '#224434' }}>
                      <li>• Pays et régions voisins</li>
                      <li>• Produits frais avec une courte durée de conservation</li>
                      <li>• Quantités moyennes à importantes</li>
                      <li>• Produits nécessitant un contrôle de la température</li>
                    </ul>
                  </div>
                </div>
                <p className="text-sm italic mt-4" style={{ color: '#224434' }}>
                  * Les itinéraires de transport terrestre et les tarifs dépendent de la destination, du type de produit et de la quantité. Contactez-nous pour la disponibilité des itinéraires spécifiques et des devis.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Incoterms */}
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
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-display font-bold mb-6" style={{ color: '#224434' }}>Comprendre les Incoterms</h2>
            <p className="mb-8" style={{ color: '#224434' }}>
              Les Incoterms définissent les responsabilités entre l'acheteur et le vendeur pour les coûts d'expédition, les risques et la logistique. Nous supportons tous les principaux Incoterms et pouvons vous aider à choisir la meilleure option pour vos besoins.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {incotermsFr.map((item, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                  <h3 className="text-lg font-display font-semibold mb-2" style={{ color: '#224434' }}>{item.term}</h3>
                  <p className="text-sm mb-3" style={{ color: '#224434' }}>{item.description}</p>
                  <p className="text-xs font-medium" style={{ color: '#D67030' }}>
                    <strong>Idéal pour :</strong> {item.bestFor}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 rounded-lg text-center" style={{ backgroundColor: '#D67030' }}>
              <p className="text-sm text-white font-bold">
                Besoin d'aide pour choisir ? Notre équipe logistique peut vous recommander l'Incoterm le plus rentable pour votre destination et la taille de votre commande.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Export Workflow */}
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
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-display font-bold text-center mb-12" style={{ color: '#224434' }}>
              Processus d'Exportation : De la Demande à la Livraison
            </h2>
            <div className="space-y-6">
              {workflowStepsFr.map((item) => (
                <div key={item.step} className="flex gap-6 items-start">
                  <div className="flex-shrink-0 w-12 h-12 text-white rounded-full flex items-center justify-center font-bold text-lg" style={{ backgroundColor: '#D67030' }}>
                    {item.step}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-display font-semibold mb-2" style={{ color: '#224434' }}>{item.title}</h3>
                    <p style={{ color: '#224434' }}>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Packaging & Container Loading */}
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
            <h2 className="text-3xl font-display font-bold mb-6" style={{ color: '#224434' }}>Emballage et Chargement des Conteneurs</h2>
            <p className="mb-6" style={{ color: '#224434' }}>
              Un emballage approprié et un chargement soigneux des conteneurs sont essentiels pour l'intégrité du produit pendant le transport international.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h4 className="text-lg font-semibold mb-3" style={{ color: '#224434' }}>Normes d'Emballage</h4>
                <ul className="space-y-2 text-sm" style={{ color: '#224434' }}>
                  <li>• Cartons et matériaux de qualité export</li>
                  <li>• Chargement sur palettes avec film étirable</li>
                  <li>• Emballage résistant à l'humidité</li>
                  <li>• Étiquetage et marquage clairs</li>
                  <li>• Conformité aux réglementations d'importation</li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h4 className="text-lg font-semibold mb-3" style={{ color: '#224434' }}>Chargement des Conteneurs</h4>
                <ul className="space-y-2 text-sm" style={{ color: '#224434' }}>
                  <li>• Pré-refroidissement des conteneurs frigorifiques</li>
                  <li>• Chargement systématique pour maximiser la capacité</li>
                  <li>• Considérations sur la circulation de l'air</li>
                  <li>• Répartition du poids pour la stabilité</li>
                  <li>• Inspection finale avant scellage</li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Lead Times & Planning */}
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
            <h2 className="text-3xl font-display font-bold mb-6" style={{ color: '#224434' }}>Délais et Planification</h2>
            <div className="bg-neutral-sand p-6 rounded-lg">
              <div className="space-y-4" style={{ color: '#224434' }}>
                <div>
                  <h4 className="font-semibold mb-2" style={{ color: '#224434' }}>Produits Surgelés :</h4>
                  <p className="text-sm">
                    Le délai typique est de 2 à 3 semaines de la confirmation de la commande à l'expédition, plus le temps de transit (10 à 30 jours selon la destination). Disponibilité toute l'année.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2" style={{ color: '#224434' }}>Produits Frais :</h4>
                  <p className="text-sm">
                    Le délai est de 7 à 10 jours de la récolte à l'expédition. La disponibilité saisonnière varie selon le produit. Planification à l'avance recommandée pendant les hautes saisons.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2" style={{ color: '#224434' }}>Traitement de la Documentation :</h4>
                  <p className="text-sm">
                    La documentation d'exportation est généralement préparée sous 2 à 3 jours ouvrables. Nous travaillons efficacement pour minimiser les retards et assurer un dédouanement fluide.
                  </p>
                </div>
              </div>
              <div className="mt-6 border-t border-neutral-border pt-4">
                <p className="text-sm font-medium" style={{ color: '#D67030' }}>
                  💡 Conseil : Planifiez les commandes à l'avance, en particulier pendant les hautes saisons de récolte ou avant les grandes fêtes, pour assurer la continuité de l'approvisionnement.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-16 text-white" style={{ backgroundColor: '#224434' }}>
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-display font-bold mb-4 text-white">Besoin d'Aide pour l'Expédition ?</h2>
            <p className="mb-8 text-white" style={{ opacity: 0.9 }}>
              Notre équipe logistique est là pour vous aider avec la planification des itinéraires, la sélection des Incoterms, les exigences en matière de documentation et la coordination des expéditions.
            </p>
            <p className="text-lg font-medium text-white" style={{ opacity: 0.9 }}>
              Contactez-nous pour discuter de vos besoins logistiques spécifiques et recevoir des recommandations d'expédition personnalisées.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
};

export default LogisticsFr;

