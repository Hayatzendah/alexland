import { products } from '@data/products';
import { productsAr } from '@data/translations/products_ar';
import { productsFr } from '@data/translations/products_fr';

export const getTranslatedProducts = (lang) => {
  const translations = lang === 'ar' ? productsAr : lang === 'fr' ? productsFr : {};
  
  return products.map(product => {
    const translation = translations[product.id];
    if (translation) {
      return {
        ...product,
        name: translation.name || product.name,
        shortDescription: translation.shortDescription || product.shortDescription,
        detailedDescription: translation.detailedDescription || product.detailedDescription,
        typicalSpecs: translation.typicalSpecs ? { ...product.typicalSpecs, ...translation.typicalSpecs } : product.typicalSpecs,
        packagingOptions: translation.packagingOptions || product.packagingOptions,
        storageGuidance: translation.storageGuidance || product.storageGuidance,
        useCases: translation.useCases || product.useCases,
        seo: translation.seo ? { ...product.seo, ...translation.seo } : product.seo
      };
    }
    return product;
  });
};

export const getTranslatedProductBySlug = (slug, lang) => {
  const translatedProducts = getTranslatedProducts(lang);
  return translatedProducts.find(p => p.slug === slug);
};

export const getLocalizedProductData = (productId, lang) => {
  const translatedProducts = getTranslatedProducts(lang);
  return translatedProducts.find(p => p.id === productId) || products.find(p => p.id === productId);
};

export const getLocalizedCategoryName = (categoryId, locale) => {
  const categoryTranslations = {
    'frozen-fruits': { en: 'Frozen Fruits', ar: 'فواكه مجمدة', fr: 'Fruits Surgelés' },
    'fresh-fruits': { en: 'Fresh Fruits', ar: 'فواكه طازجة', fr: 'Fruits Frais' },
    'frozen-vegetables': { en: 'Frozen Vegetables', ar: 'خضروات مجمدة', fr: 'Légumes Surgelés' },
    'fresh-vegetables': { en: 'Fresh Vegetables', ar: 'خضروات طازجة', fr: 'Légumes Frais' },
    'french-fries': { en: 'French Fries', ar: 'بطاطس مقلية', fr: 'Frites' },
    'dried-fruits': { en: 'Dried Fruits', ar: 'فواكه مجففة', fr: 'Fruits Secs' },
  };
  return categoryTranslations[categoryId]?.[locale] || categoryTranslations[categoryId]?.en || '';
};

export const getLocalizedProductSlug = (originalSlug, locale) => {
  if (locale === 'en') return originalSlug;
  return `${locale}-${originalSlug}`;
};

export const getLocalizedPath = (path, locale) => {
  if (locale === 'en') {
    if (path.startsWith('/ar')) return path.substring(3) || '/';
    if (path.startsWith('/fr')) return path.substring(3) || '/';
    return path;
  }
  
  if (path.startsWith(`/${locale}`)) return path;

  let cleanPath = path;
  if (path.startsWith('/ar') || path.startsWith('/fr')) {
    cleanPath = path.substring(3);
  }

  const localizedPrefix = `/${locale}`;
  if (cleanPath === '/' || cleanPath === '') return localizedPrefix;
  
  return `${localizedPrefix}${cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`}`;
};
