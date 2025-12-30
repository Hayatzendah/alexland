import { useSearchParams, Link } from 'react-router-dom';
import Container from '@components/common/Container';
import LazyImage from '@components/common/LazyImage';
import SEO from '@components/seo/SEO';
import JsonLd from '@components/seo/JsonLd';
import { pageSEO, productListSchema } from '@components/seo/seoConfig';
import { categories } from '@data/categories';
import { getTranslatedProducts } from '@utils/productTranslations';
import { useState, useEffect, useMemo } from 'react';

const ProductsFr = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') || 'all';
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(categoryParam);

  const translatedProducts = useMemo(() => getTranslatedProducts('fr'), []);

  const categoriesFr = [
    { id: 'frozen-fruits', name: 'Fruits Surgelés' },
    { id: 'fresh-fruits', name: 'Fruits Frais' },
    { id: 'frozen-vegetables', name: 'Légumes Surgelés' },
    { id: 'fresh-vegetables', name: 'Légumes Frais' },
    { id: 'french-fries', name: 'Frites' },
    { id: 'dried-fruits', name: 'Fruits Secs' },
  ];

  const filteredProducts = useMemo(() => {
    let result = translatedProducts;
    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory);
    }
    if (searchQuery) {
      const lowerQuery = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(lowerQuery) || 
        p.shortDescription.toLowerCase().includes(lowerQuery)
      );
    }
    return result;
  }, [selectedCategory, searchQuery, translatedProducts]);

  useEffect(() => {
    const urlCategory = searchParams.get('category') || 'all';
    if (urlCategory !== selectedCategory) {
      setSelectedCategory(urlCategory);
    }
  }, [searchParams]);

  const onCategoryClick = (categoryId) => {
    setSelectedCategory(categoryId);
    if (categoryId === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: categoryId });
    }
  };

  const currentCategoryName = selectedCategory === 'all'
    ? 'Tous les produits'
    : categoriesFr.find(c => c.id === selectedCategory)?.name || 'Tous les produits';

  return (
    <>
      <SEO {...pageSEO.products} title="Nos Produits - Exportations Agricoles ALEX LAND" description="Parcourez notre catalogue complet de fruits surgelés, produits frais, légumes surgelés et frites de qualité export." />
      <JsonLd data={productListSchema(filteredProducts, currentCategoryName)} />

      {/* Page Header */}
      <section className="text-white py-16" style={{ backgroundColor: '#224434' }}>
        <Container>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4 text-white">Nos Produits</h1>
          <p className="text-lg text-white max-w-2xl" style={{ opacity: 0.9 }}>
            Parcourez notre catalogue complet de fruits surgelés, produits frais, légumes surgelés et frites de qualité export.
          </p>
        </Container>
      </section>

      {/* Category Filter */}
      <section 
        className="py-6 relative"
        style={{
          background: '#FFFFFF',
          marginTop: '-20px',
          marginBottom: '-20px',
          paddingTop: '40px',
          paddingBottom: '40px'
        }}
      >
        <Container>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => onCategoryClick('all')}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                selectedCategory === 'all'
                  ? 'text-white'
                  : 'bg-white text-primary hover:bg-opacity-90'
              }`}
              style={{
                backgroundColor: selectedCategory === 'all' ? '#D67030' : 'transparent',
                border: selectedCategory === 'all' ? 'none' : '2px solid #224434',
                color: selectedCategory === 'all' ? '#FFFFFF' : '#224434'
              }}
            >
              Tous les produits
            </button>
            {categoriesFr.map((category) => (
              <button
                key={category.id}
                onClick={() => onCategoryClick(category.id)}
                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                  selectedCategory === category.id
                    ? 'text-white'
                    : 'bg-white text-primary hover:bg-opacity-90'
                }`}
                style={{
                  backgroundColor: selectedCategory === category.id ? '#D67030' : 'transparent',
                  border: selectedCategory === category.id ? 'none' : '2px solid #224434',
                  color: selectedCategory === category.id ? '#FFFFFF' : '#224434'
                }}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="mt-4">
            <input
              type="text"
              placeholder="Rechercher des produits..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full max-w-md px-4 py-2 rounded-lg border focus:outline-none focus:ring-2"
              style={{
                borderColor: '#224434',
                color: '#224434'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#D67030';
                e.target.style.boxShadow = '0 0 0 2px rgba(214, 112, 48, 0.2)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#224434';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>
        </Container>
      </section>

      {/* Products Grid */}
      <section 
        className="py-16 relative"
        style={{
          background: 'rgba(59, 166, 200, 0.05)',
          marginTop: '-20px',
          paddingTop: '60px',
          paddingBottom: '60px'
        }}
      >
        <Container>
          {filteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl" style={{ color: '#224434' }}>Aucun produit ne correspond à vos critères.</p>
            </div>
          ) : (
            <>
              <p className="text-sm mb-6" style={{ color: '#224434' }}>
                Affichage de {filteredProducts.length} {filteredProducts.length === 1 ? 'produit' : 'produits'}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map((product) => (
                  <Link
                    key={product.id}
                    to={`/fr/products/${product.slug}`}
                    className="group"
                  >
                    <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-200">
                      <div className="h-56 overflow-hidden relative">
                        <LazyImage
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full group-hover:scale-110 transition-transform duration-200"
                        />
                        <span className="absolute top-3 right-3 text-white text-xs font-semibold px-3 py-1 rounded-full" style={{ backgroundColor: '#D67030' }}>
                          {categoriesFr.find(c => c.id === product.category)?.name}
                        </span>
                      </div>
                      <div className="p-6">
                        <h3 className="text-xl font-display font-semibold mb-2" style={{ color: '#224434' }}>
                          {product.name}
                        </h3>
                        <p className="text-sm mb-4 line-clamp-2" style={{ color: '#224434' }}>
                          {product.shortDescription}
                        </p>
                        <span className="font-medium text-sm" style={{ color: '#D67030' }}>Voir les détails →</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </>
          )}
        </Container>
      </section>
    </>
  );
};

export default ProductsFr;

