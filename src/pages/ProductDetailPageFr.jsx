import { useParams, Link, Navigate } from 'react-router-dom';
import Container from '@components/common/Container';
import Button from '@components/common/Button';
import LazyImage from '@components/common/LazyImage';
import SEO from '@components/seo/SEO';
import JsonLd from '@components/seo/JsonLd';
import { productSchema } from '@components/seo/seoConfig';
import { getRelatedProducts } from '@data/products';
import { getTranslatedProductBySlug, getTranslatedProducts } from '@utils/productTranslations';
import { CONTACT_INFO } from '@utils/constants';

const ProductDetailPageFr = () => {
  const { slug } = useParams();
  const product = getTranslatedProductBySlug(slug, 'fr');

  if (!product) {
    return <Navigate to="/fr/products" replace />;
  }

  const allTranslated = getTranslatedProducts('fr');
  const relatedProducts = allTranslated
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const categoriesFr = {
    'frozen-fruits': 'Fruits Surgelés',
    'fresh-fruits': 'Fruits Frais',
    'frozen-vegetables': 'Légumes Surgelés',
    'fresh-vegetables': 'Légumes Frais',
    'french-fries': 'Frites',
    'dried-fruits': 'Fruits Secs',
  };

  const specLabels = {
    variety: 'Variété',
    sliceSize: 'Taille de tranche',
    brixLevel: 'Taux de sucre (Brix)',
    storageTemp: 'Température de stockage',
    shelfLife: 'Durée de conservation',
    certification: 'Certifications',
    podSize: 'Taille de la gousse',
    color: 'Couleur',
    defects: 'Défauts',
    peaSize: 'Taille du pois',
    texture: 'Texture',
    carrotCut: 'Coupe de carotte',
    ratio: 'Ratio',
    preparation: 'Préparation',
    composition: 'Composition',
    cutSize: 'Taille de coupe',
    quality: 'Qualité',
    form: 'Forme',
    sizeRange: 'Gamme de tailles',
    acidityLevel: 'Niveau d\'acidité',
    weight: 'Poids',
    berrySize: 'Taille de la baie',
    headSize: 'Taille de la tête',
    bulbSize: 'Taille du bulbe',
    moistureContent: 'Taux d\'humidité',
  };

  return (
    <>
      <SEO {...product.seo} url={`/fr/products/${product.slug}`} type="product" image={product.image} />
      <JsonLd data={productSchema(product)} />

      {/* Product Hero */}
      <section className="py-12 text-white" style={{ backgroundColor: '#224434' }}>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Images */}
            <div className="space-y-4">
              {product.images && product.images.length > 0 ? (
                <>
                  {/* Main Image */}
                  <div className="rounded-lg overflow-hidden shadow-lg">
                    <LazyImage
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full aspect-square object-cover"
                    />
                  </div>
                  {/* Additional Images */}
                  {product.images.length > 1 && (
                    <div className="grid grid-cols-2 gap-4">
                      {product.images.slice(1).map((img, index) => (
                        <div key={index} className="rounded-lg overflow-hidden shadow-md">
                          <LazyImage
                            src={img}
                            alt={`${product.name} - Image ${index + 2}`}
                            className="w-full aspect-square object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div className="rounded-lg overflow-hidden shadow-lg">
                  <LazyImage
                    src={product.image}
                    alt={product.name}
                    className="w-full aspect-square"
                  />
                </div>
              )}
            </div>

            {/* Product Info */}
            <div>
              <div className="mb-4">
                <Link
                  to={`/fr/products?category=${product.category}`}
                  className="text-sm hover:underline"
                  style={{ color: '#D67030' }}
                >
                  {categoriesFr[product.category] || product.category}
                </Link>
              </div>
              <h1 className="text-3xl md:text-4xl font-display font-bold mb-4 text-white">
                {product.name}
              </h1>
              <p className="text-lg mb-6 text-white" style={{ opacity: 0.9 }}>{product.shortDescription}</p>

              {/* Quick Actions */}
              <div className="flex flex-wrap gap-4 mb-8">
                <a href={CONTACT_INFO.whatsapp.getProductUrl(product.name)} target="_blank" rel="noopener noreferrer">
                  <Button
                    style={{
                      backgroundColor: '#D67030',
                      color: '#FFFFFF'
                    }}
                  >
                    Demander via WhatsApp
                  </Button>
                </a>
                <a href={`mailto:${CONTACT_INFO.email}?subject=Inquiry about ${product.name}`}>
                  <Button
                    style={{
                      backgroundColor: '#D67030',
                      color: '#FFFFFF'
                    }}
                  >
                    Demander par Email
                  </Button>
                </a>
              </div>

              {/* Stock Status */}
              <div className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium mb-6" style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)', color: '#FFFFFF' }}>
                <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
                {product.inStock ? 'En Stock' : 'Contactez pour disponibilité'}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Detailed Description */}
      <section className="py-12" style={{ backgroundColor: '#FFFFFF' }}>
        <Container>
          <h2 className="text-2xl font-display font-bold mb-6" style={{ color: '#224434' }}>Aperçu du produit</h2>
          <p className="leading-relaxed whitespace-pre-line" style={{ color: '#224434' }}>{product.detailedDescription}</p>
        </Container>
      </section>

      {/* Specifications */}
      <section className="py-12" style={{ backgroundColor: 'rgba(59, 166, 200, 0.05)' }}>
        <Container>
          <h2 className="text-2xl font-display font-bold mb-6" style={{ color: '#224434' }}>Spécifications Typiques</h2>
          <div className="bg-white rounded-lg p-6 shadow-md">
            <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(product.typicalSpecs).map(([key, value]) => (
                <div key={key} className="border-b border-neutral-border pb-4 last:border-0">
                  <dt className="text-sm font-semibold mb-1" style={{ color: '#224434' }}>
                    {specLabels[key] || key}
                  </dt>
                  <dd style={{ color: '#224434' }}>{value}</dd>
                </div>
              ))}
            </dl>
            <p className="text-sm mt-4 italic" style={{ color: '#224434' }}>
              * Les spécifications peuvent varier. Documentation complète disponible sur demande.
            </p>
          </div>
        </Container>
      </section>

      {/* Packaging Options */}
      <section className="py-12" style={{ backgroundColor: '#FFFFFF' }}>
        <Container>
          <h2 className="text-2xl font-display font-bold mb-6" style={{ color: '#224434' }}>Options d'Emballage</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {product.packagingOptions.map((option, index) => (
              <li key={index} className="flex items-start">
                <span className="mr-2" style={{ color: '#D67030' }}>✓</span>
                <span style={{ color: '#224434' }}>{option}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Storage & Use Cases */}
      <section className="py-12" style={{ backgroundColor: 'rgba(59, 166, 200, 0.05)' }}>
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Storage Guidance */}
            <div>
              <h2 className="text-2xl font-display font-bold mb-6" style={{ color: '#224434' }}>Conseils de stockage</h2>
              <p style={{ color: '#224434' }}>{product.storageGuidance}</p>
            </div>

            {/* Use Cases */}
            <div>
              <h2 className="text-2xl font-display font-bold mb-6" style={{ color: '#224434' }}>Applications et utilisations</h2>
              <ul className="space-y-2">
                {product.useCases.map((useCase, index) => (
                  <li key={index} className="flex items-start">
                    <span className="mr-2" style={{ color: '#D67030' }}>•</span>
                    <span style={{ color: '#224434' }}>{useCase}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-12" style={{ backgroundColor: '#FFFFFF' }}>
          <Container>
            <h2 className="text-2xl font-display font-bold mb-8" style={{ color: '#224434' }}>Produits Connexes</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <Link
                  key={relatedProduct.id}
                  to={`/fr/products/${relatedProduct.slug}`}
                  className="group"
                >
                  <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-200">
                    <div className="h-48 overflow-hidden">
                      <LazyImage
                        src={relatedProduct.image}
                        alt={relatedProduct.name}
                        className="w-full h-full group-hover:scale-110 transition-transform duration-200"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold mb-2" style={{ color: '#224434' }}>{relatedProduct.name}</h3>
                      <p className="text-sm line-clamp-2" style={{ color: '#224434' }}>{relatedProduct.shortDescription}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Bottom CTA */}
      <section className="py-12 text-white" style={{ backgroundColor: '#224434' }}>
        <Container>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-display font-bold mb-4 text-white">Intéressé par {product.name} ?</h2>
            <p className="mb-8 text-white" style={{ opacity: 0.9 }}>
              Contactez-nous pour les prix, les spécifications et les informations d'expédition.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href={CONTACT_INFO.whatsapp.getProductUrl(product.name)} target="_blank" rel="noopener noreferrer">
                <Button 
                  size="lg"
                  style={{
                    backgroundColor: '#D67030',
                    color: '#FFFFFF'
                  }}
                >
                  Demander via WhatsApp
                </Button>
              </a>
              <Link to="/fr/contact">
                <Button 
                  size="lg"
                  style={{
                    backgroundColor: '#D67030',
                    color: '#FFFFFF'
                  }}
                >
                  Page de contact
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default ProductDetailPageFr;

