import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { lazy, Suspense } from 'react';
import Layout from '@components/layout/Layout';
import LoadingSpinner from '@components/common/LoadingSpinner';

// Eager load Home page for faster initial render
import Home from '@pages/Home';
const HomeAr = lazy(() => import('@pages/HomeAr'));
const HomeFr = lazy(() => import('@pages/HomeFr'));

// Lazy load other pages
const About = lazy(() => import('@pages/About'));
const AboutAr = lazy(() => import('@pages/AboutAr'));
const AboutFr = lazy(() => import('@pages/AboutFr'));
const Products = lazy(() => import('@pages/Products'));
const ProductsAr = lazy(() => import('@pages/ProductsAr'));
const ProductsFr = lazy(() => import('@pages/ProductsFr'));
const ProductDetailPage = lazy(() => import('@pages/ProductDetailPage'));
const ProductDetailPageAr = lazy(() => import('@pages/ProductDetailPageAr'));
const ProductDetailPageFr = lazy(() => import('@pages/ProductDetailPageFr'));
const Quality = lazy(() => import('@pages/Quality'));
const QualityAr = lazy(() => import('@pages/QualityAr'));
const QualityFr = lazy(() => import('@pages/QualityFr'));
const Logistics = lazy(() => import('@pages/Logistics'));
const LogisticsAr = lazy(() => import('@pages/LogisticsAr'));
const LogisticsFr = lazy(() => import('@pages/LogisticsFr'));
const Contact = lazy(() => import('@pages/Contact'));
const ContactAr = lazy(() => import('@pages/ContactAr'));
const ContactFr = lazy(() => import('@pages/ContactFr'));
const NotFound = lazy(() => import('@pages/NotFound'));

function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Layout>
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/ar" element={<HomeAr />} />
              <Route path="/fr" element={<HomeFr />} />
              <Route path="/about" element={<About />} />
              <Route path="/ar/about" element={<AboutAr />} />
              <Route path="/fr/about" element={<AboutFr />} />
              <Route path="/products" element={<Products />} />
              <Route path="/ar/products" element={<ProductsAr />} />
              <Route path="/fr/products" element={<ProductsFr />} />
              <Route path="/products/:slug" element={<ProductDetailPage />} />
              <Route path="/ar/products/:slug" element={<ProductDetailPageAr />} />
              <Route path="/fr/products/:slug" element={<ProductDetailPageFr />} />
              <Route path="/quality" element={<Quality />} />
              <Route path="/ar/quality" element={<QualityAr />} />
              <Route path="/fr/quality" element={<QualityFr />} />
              <Route path="/logistics" element={<Logistics />} />
              <Route path="/ar/logistics" element={<LogisticsAr />} />
              <Route path="/fr/logistics" element={<LogisticsFr />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/ar/contact" element={<ContactAr />} />
              <Route path="/fr/contact" element={<ContactFr />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </Layout>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
