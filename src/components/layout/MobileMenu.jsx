import { NavLink, useLocation } from 'react-router-dom';
import { getLocalizedPath } from '@utils/productTranslations';

const MobileMenu = ({ isOpen, onClose }) => {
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

  if (!isOpen) return null;

  return (
    <div className="lg:hidden bg-white border-t border-neutral-border" dir={isArabic ? 'rtl' : 'ltr'}>
      <nav className="px-4 py-4">
        <ul className="space-y-2">
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                onClick={onClose}
                className={({ isActive }) =>
                  `block py-3 px-4 rounded-lg text-base font-medium transition-colors duration-200 ${
                    isActive
                      ? 'bg-accent text-white'
                      : 'text-primary hover:bg-neutral-sand'
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default MobileMenu;
