import { useParams, Link, Navigate } from 'react-router-dom';
import Container from '@components/common/Container';
import Button from '@components/common/Button';
import LazyImage from '@components/common/LazyImage';
import SEO from '@components/seo/SEO';
import JsonLd from '@components/seo/JsonLd';
import { productSchema } from '@components/seo/seoConfig';
import { getProductBySlug, getRelatedProducts } from '@data/products';
import { categories } from '@data/categories';
import { CONTACT_INFO } from '@utils/constants';

const ProductDetailPage = () => {
  const { slug } = useParams();
  const product = getProductBySlug(slug);

  if (!product) {
    return <Navigate to="/products" replace />;
  }

  const relatedProducts = getRelatedProducts(product, 3);
  const category = categories.find(c => c.id === product.category);

  return (
    <>
      <SEO {...product.seo} url={`/products/${product.slug}`} type="product" image={product.image} />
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
                  to={`/products?category=${product.category}`}
                  className="text-sm hover:underline"
                  style={{ color: '#D67030' }}
                >
                  {category?.name}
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
                    Inquire via WhatsApp
                  </Button>
                </a>
                <a href={`mailto:${CONTACT_INFO.email}?subject=Inquiry about ${product.name}`}>
                  <Button
                    style={{
                      backgroundColor: '#D67030',
                      color: '#FFFFFF'
                    }}
                  >
                    Email Inquiry
                  </Button>
                </a>
              </div>

              {/* Stock Status */}
              <div className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium mb-6" style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)', color: '#FFFFFF' }}>
                <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
                {product.inStock ? 'In Stock' : 'Contact for Availability'}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Detailed Description */}
      <section className="py-12" style={{ backgroundColor: '#FFFFFF' }}>
        <Container>
          <h2 className="text-2xl font-display font-bold mb-6" style={{ color: '#224434' }}>Product Overview</h2>
          <p className="leading-relaxed whitespace-pre-line" style={{ color: '#224434' }}>{product.detailedDescription}</p>
        </Container>
      </section>

      {/* Specifications */}
      <section className="py-12" style={{ backgroundColor: 'rgba(59, 166, 200, 0.05)' }}>
        <Container>
          <h2 className="text-2xl font-display font-bold mb-6" style={{ color: '#224434' }}>Typical Specifications</h2>
          <div className="bg-white rounded-lg p-6 shadow-md">
            <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(product.typicalSpecs).map(([key, value]) => (
                <div key={key} className="border-b border-neutral-border pb-4 last:border-0">
                  <dt className="text-sm font-semibold mb-1 capitalize" style={{ color: '#224434' }}>
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </dt>
                  <dd style={{ color: '#224434' }}>{value}</dd>
                </div>
              ))}
            </dl>
            <p className="text-sm mt-4 italic" style={{ color: '#224434' }}>
              * Specifications may vary. Complete documentation available upon request.
            </p>
          </div>
        </Container>
      </section>

      {/* Packaging Options */}
      <section className="py-12" style={{ backgroundColor: '#FFFFFF' }}>
        <Container>
          <h2 className="text-2xl font-display font-bold mb-6" style={{ color: '#224434' }}>Packaging Options</h2>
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
              <h2 className="text-2xl font-display font-bold mb-6" style={{ color: '#224434' }}>Storage Guidance</h2>
              <p style={{ color: '#224434' }}>{product.storageGuidance}</p>
            </div>

            {/* Use Cases */}
            <div>
              <h2 className="text-2xl font-display font-bold mb-6" style={{ color: '#224434' }}>Applications & Use Cases</h2>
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
            <h2 className="text-2xl font-display font-bold mb-8" style={{ color: '#224434' }}>Related Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <Link
                  key={relatedProduct.id}
                  to={`/products/${relatedProduct.slug}`}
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
            <h2 className="text-3xl font-display font-bold mb-4 text-white">Interested in {product.name}?</h2>
            <p className="mb-8 text-white" style={{ opacity: 0.9 }}>
              Contact us for pricing, specifications, and shipping information.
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
                  WhatsApp Inquiry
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

export default ProductDetailPage;
