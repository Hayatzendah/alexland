import { NavLink, useLocation } from 'react-router-dom';
import { getLocalizedPath } from '@utils/productTranslations';

const Navigation = ({ isHomePage }) => {
  const { pathname } = useLocation();
  const isArabic = pathname.startsWith('/ar');
  const isFrench = pathname.startsWith('/fr');

  const getNavLinks = () => {
    if (isArabic) {
      return [
        { to: getLocalizedPath('/', 'ar'), label: 'الرئيسية' },
        { to: getLocalizedPath('/about', 'ar'), label: 'عن الشركة' },
        { to: getLocalizedPath('/products', 'ar'), label: 'المنتجات' },
        { to: getLocalizedPath('/quality', 'ar'), label: 'الجودة' },
        { to: getLocalizedPath('/logistics', 'ar'), label: 'اللوجستيات' },
        { to: getLocalizedPath('/contact', 'ar'), label: 'اتصل بنا' },
      ];
    }
    if (isFrench) {
      return [
        { to: getLocalizedPath('/', 'fr'), label: 'Accueil' },
        { to: getLocalizedPath('/about', 'fr'), label: 'À Propos' },
        { to: getLocalizedPath('/products', 'fr'), label: 'Produits' },
        { to: getLocalizedPath('/quality', 'fr'), label: 'Qualité' },
        { to: getLocalizedPath('/logistics', 'fr'), label: 'Logistique' },
        { to: getLocalizedPath('/contact', 'fr'), label: 'Contact' },
      ];
    }
    return [
      { to: getLocalizedPath('/', 'en'), label: 'Home' },
      { to: getLocalizedPath('/about', 'en'), label: 'About' },
      { to: getLocalizedPath('/products', 'en'), label: 'Products' },
      { to: getLocalizedPath('/quality', 'en'), label: 'Quality' },
      { to: getLocalizedPath('/logistics', 'en'), label: 'Logistics' },
      { to: getLocalizedPath('/contact', 'en'), label: 'Contact' },
    ];
  };

  const navLinks = getNavLinks();

  return (
    <nav dir={isArabic ? 'rtl' : 'ltr'}>
      <ul className={`flex items-center ${isArabic ? 'space-x-reverse space-x-8' : 'space-x-8'}`}>
        {navLinks.map((link) => (
          <li key={link.to}>
            <NavLink
              to={link.to}
              className={({ isActive }) =>
                `text-sm ${isHomePage ? 'font-bold' : 'font-medium'} transition-colors duration-200 ${
                  isActive
                    ? 'text-accent underline decoration-2 underline-offset-4'
                    : isHomePage ? 'text-white hover:text-accent' : 'text-primary hover:text-accent'
                }`
              }
              style={{
                textShadow: isHomePage ? '2px 2px 4px rgba(0, 0, 0, 0.8)' : 'none'
              }}
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;
