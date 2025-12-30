import { Link, useLocation } from 'react-router-dom';
import Container from '@components/common/Container';
import Button from '@components/common/Button';
import { getLocalizedPath } from '@utils/productTranslations';

const NotFound = () => {
  const { pathname } = useLocation();
  const isArabic = pathname.startsWith('/ar');
  const isFrench = pathname.startsWith('/fr');
  const locale = isArabic ? 'ar' : isFrench ? 'fr' : 'en';

  const content = {
    en: {
      title: '404',
      subtitle: 'Page Not Found',
      description: "The page you're looking for doesn't exist or has been moved.",
      homeBtn: 'Go to Homepage',
      productsBtn: 'View Products'
    },
    ar: {
      title: '٤٠٤',
      subtitle: 'الصفحة غير موجودة',
      description: 'الصفحة التي تبحث عنها غير موجودة أو تم نقلها.',
      homeBtn: 'العودة للرئيسية',
      productsBtn: 'عرض المنتجات'
    },
    fr: {
      title: '404',
      subtitle: 'Page non trouvée',
      description: "La page que vous recherchez n'existe pas ou a été déplacée.",
      homeBtn: "Aller à l'accueil",
      productsBtn: 'Voir les produits'
    }
  };

  const t = content[locale];

  return (
    <section className="py-20" dir={isArabic ? 'rtl' : 'ltr'}>
      <Container>
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="text-6xl font-display font-bold text-primary mb-4">{t.title}</h1>
          <h2 className="text-3xl font-display font-semibold text-primary mb-6">
            {t.subtitle}
          </h2>
          <p className="text-lg text-neutral-sage mb-8">
            {t.description}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to={getLocalizedPath('/', locale)}>
              <Button>{t.homeBtn}</Button>
            </Link>
            <Link to={getLocalizedPath('/products', locale)}>
              <Button variant="outline">{t.productsBtn}</Button>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default NotFound;
