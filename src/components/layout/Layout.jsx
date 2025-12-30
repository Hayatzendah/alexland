import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import WhatsAppButton from '@components/common/WhatsAppButton';
import SocialMediaSidebar from '@components/common/SocialMediaSidebar';

const Layout = ({ children }) => {
  const { pathname } = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const isHomePage = pathname === '/' || pathname === '/ar' || pathname === '/fr';

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
      <SocialMediaSidebar />
      <WhatsAppButton />
    </div>
  );
};

export default Layout;
