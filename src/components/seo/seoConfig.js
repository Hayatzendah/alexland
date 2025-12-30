export const pageSEO = {
  home: {
    title: 'ALEX LAND - Premium Agricultural Exports from Egypt | Frozen Fruits & Fresh Produce',
    description: 'Leading Egyptian exporter of premium frozen fruits, fresh produce, and frozen vegetables. HACCP certified, international quality standards, reliable logistics. Contact us for bulk orders.',
    keywords: ['Egyptian agricultural exports', 'frozen fruits supplier', 'fresh produce Egypt', 'international food exporter', 'HACCP certified', 'frozen vegetables'],
    url: '/',
  },
  about: {
    title: 'About ALEX LAND - Egyptian Agricultural Export Excellence',
    description: 'Learn about ALEX LAND\'s mission to deliver premium Egyptian agricultural products globally. Our story, values, and commitment to quality and sustainability.',
    keywords: ['about ALEX LAND', 'Egyptian exporter', 'agricultural company Egypt', 'food export mission'],
    url: '/about',
  },
  products: {
    title: 'Our Products - Frozen Fruits, Fresh Produce & Vegetables | ALEX LAND',
    description: 'Browse our complete catalog of export-quality products: IQF frozen fruits, fresh seasonal produce, frozen vegetables, and french fries. All HACCP certified with international shipping.',
    keywords: ['frozen fruits catalog', 'fresh produce supplier', 'Egyptian products', 'export vegetables', 'IQF fruits'],
    url: '/products',
  },
  quality: {
    title: 'Quality & Compliance - HACCP Certified Facilities | ALEX LAND',
    description: 'Our commitment to quality: HACCP certification, ISO 22000, complete traceability, rigorous testing, and international compliance standards for all exports.',
    keywords: ['HACCP certified', 'food safety standards', 'quality assurance', 'ISO 22000', 'export compliance'],
    url: '/quality',
  },
  logistics: {
    title: 'Export Logistics - Shipping & Incoterms Guide | ALEX LAND',
    description: 'Learn about our export process: shipping methods, Incoterms options (FOB, CIF, CFR), cold chain management, and reliable delivery to global destinations.',
    keywords: ['export logistics', 'Incoterms', 'cold chain shipping', 'international freight', 'container shipping'],
    url: '/logistics',
  },
  contact: {
    title: 'Contact ALEX LAND - Get Export Quote & Inquiry',
    description: 'Contact ALEX LAND for product inquiries, export quotes, and partnership opportunities. Email, phone, WhatsApp available. Fast response guaranteed.',
    keywords: ['contact ALEX LAND', 'export inquiry', 'get quote', 'bulk order', 'supplier contact'],
    url: '/contact',
  },
};

// JSON-LD Schemas
export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'ALEX LAND',
  url: 'https://alexlandexpo.com',
  logo: 'https://alexlandexpo.com/images/logo.jpg',
  description: 'Premium agricultural exports from Egypt - frozen fruits, fresh produce, and frozen vegetables.',
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+20-122-119-7992',
    contactType: 'Sales',
    email: 'info@alexlandexpo.com',
    availableLanguage: ['English', 'Arabic'],
  },
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'EG',
    addressLocality: 'Alexandria',
  },
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'ALEX LAND',
  url: 'https://alexlandexpo.com',
  potentialAction: {
    '@type': 'SearchAction',
    target: 'https://alexlandexpo.com/products?q={search_term_string}',
    'query-input': 'required name=search_term_string',
  },
};

export const productSchema = (product) => ({
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: product.name,
  description: product.shortDescription,
  image: product.image,
  brand: {
    '@type': 'Brand',
    name: 'ALEX LAND',
  },
  offers: {
    '@type': 'Offer',
    availability: product.inStock
      ? 'https://schema.org/InStock'
      : 'https://schema.org/OutOfStock',
    priceCurrency: 'USD',
    seller: {
      '@type': 'Organization',
      name: 'ALEX LAND',
    },
  },
  category: product.category,
});

export const productListSchema = (products, categoryName = 'All Products') => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: `${categoryName} - ALEX LAND`,
  description: `Browse our ${categoryName.toLowerCase()} catalog`,
  numberOfItems: products.length,
  itemListElement: products.map((product, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    item: {
      '@type': 'Product',
      name: product.name,
      description: product.shortDescription,
      image: product.image,
      url: `https://alexlandexpo.com/products/${product.slug}`,
      brand: {
        '@type': 'Brand',
        name: 'ALEX LAND',
      },
    },
  })),
});
