import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Container from '@components/common/Container';
import Navigation from './Navigation';
import MobileMenu from './MobileMenu';
import { CONTACT_INFO } from '@utils/constants';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const isArabic = pathname.startsWith('/ar');
  const isFrench = pathname.startsWith('/fr');
  const isHomePage = pathname === '/' || pathname === '/ar' || pathname === '/fr';

  const getLanguagePath = (lang) => {
    const currentPath = pathname;
    // Remove current lang prefix if exists
    let cleanPath = currentPath;
    if (currentPath.startsWith('/ar')) cleanPath = currentPath.replace('/ar', '');
    else if (currentPath.startsWith('/fr')) cleanPath = currentPath.replace('/fr', '');
    
    if (lang === 'en') return cleanPath || '/';
    return `/${lang}${cleanPath}`;
  };

  const homePath = isArabic ? '/ar' : isFrench ? '/fr' : '/';

  return (
    <div className="relative z-50">
      {/* Sub Header */}
      <div className="bg-primary text-white py-2">
        <Container>
          <div className="flex items-center justify-between">
            <p className="text-sm md:text-base font-bold">Alex land for investment and Export</p>
            <div className="flex items-center gap-6">
              {/* Language Switcher */}
              <div className="flex items-center gap-3 border-r border-white/20 pr-6">
                <Link to={getLanguagePath('en')} className={`text-xs md:text-sm hover:text-accent transition-colors ${!isArabic && !isFrench ? 'font-bold underline' : ''}`}>EN</Link>
                <Link to={getLanguagePath('ar')} className={`text-xs md:text-sm hover:text-accent transition-colors ${isArabic ? 'font-bold underline' : ''}`}>AR</Link>
                <Link to={getLanguagePath('fr')} className={`text-xs md:text-sm hover:text-accent transition-colors ${isFrench ? 'font-bold underline' : ''}`}>FR</Link>
              </div>
              <div className="flex items-center gap-4">
                {/* LinkedIn Icon */}
                <a
                  href={CONTACT_INFO.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-6 h-6 flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
                {/* Facebook Icon */}
                <a
                  href={CONTACT_INFO.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-6 h-6 flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                {/* Instagram Icon */}
                <a
                  href={CONTACT_INFO.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-6 h-6 flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Main Header */}
      <header className={`${isHomePage ? 'absolute top-full' : 'relative'} left-0 w-full z-50`} style={{ backgroundColor: isHomePage ? 'transparent' : '#FFFFFF' }}>
        <Container>
          <div className="flex items-center justify-between h-[100px]">
          {/* Logo */}
          <Link to={homePath} className="flex items-center gap-3">
            <img
              src="/images/Untitled design.svg"
              alt="ALEX LAND - Egyptian Agricultural Exports"
              style={{ 
                width: '180px', 
                height: '90px',
                ...(isHomePage ? {} : {
                  filter: `
                    drop-shadow(0 0 4px rgba(34, 68, 52, 0.4))
                    drop-shadow(0 0 8px rgba(214, 112, 48, 0.3))
                    drop-shadow(0 0 12px rgba(59, 166, 200, 0.3))
                    drop-shadow(0 2px 8px rgba(0, 0, 0, 0.4))
                    drop-shadow(0 4px 16px rgba(0, 0, 0, 0.3))
                  `,
                  WebkitFilter: `
                    drop-shadow(0 0 4px rgba(34, 68, 52, 0.4))
                    drop-shadow(0 0 8px rgba(214, 112, 48, 0.3))
                    drop-shadow(0 0 12px rgba(59, 166, 200, 0.3))
                    drop-shadow(0 2px 8px rgba(0, 0, 0, 0.4))
                    drop-shadow(0 4px 16px rgba(0, 0, 0, 0.3))
                  `
                })
              }}
              className="object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:block">
            <Navigation isHomePage={isHomePage} />
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`lg:hidden p-2 ${isHomePage ? 'text-white' : 'text-primary'}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </Container>

      {/* Mobile Menu */}
      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
    </header>
  </div>
  );
};

export default Header;
