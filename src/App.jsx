import { lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Seo from './components/seo/Seo';
import { lazyWhenVisible } from './utils/lazyWhenVisible';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/layout/Navbar';
import WhatsAppButton from './components/ui/WhatsAppButton';
import MobileConversionBar from './components/ui/MobileConversionBar';

import Home from './pages/Home';

const Footer = lazyWhenVisible(() => import('./components/layout/Footer'), 'footer');

const Packages = lazy(() => import('./pages/Packages'));
const PackageDetails = lazy(() => import('./pages/PackageDetails'));
const Destinations = lazy(() => import('./pages/Destinations'));
const DestinationDetails = lazy(() => import('./pages/DestinationDetails'));
const Services = lazy(() => import('./pages/Services'));
const Transportation = lazy(() => import('./pages/Transportation'));
const Hotels = lazy(() => import('./pages/Hotels'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Reviews = lazy(() => import('./pages/Reviews'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const CustomizeTour = lazy(() => import('./pages/CustomizeTour'));
const NotFound = lazy(() => import('./pages/NotFound'));

function PageLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-ivory-100">
      <div className="h-9 w-9 animate-spin rounded-full border-2 border-gold-400 border-t-transparent" />
    </div>
  );
}

const snowfall = (
  <div className="christmas-snow" aria-hidden="true">
    {Array.from({ length: 24 }, (_, i) => (
      <span key={i} style={{
        left: `${(i * 37 + 2) % 100}%`,
        width: `${3 + (i * 7) % 4}px`,
        animationDuration: `${12 + (i * 5) % 9}s`,
        animationDelay: `-${(i * 13 % 24) / 24 * (12 + (i * 5) % 9)}s`,
        '--drift': `${(i * 19) % 65 - 32}px`,
      }} />
    ))}
  </div>
);

export default function App() {
  const { pathname } = useLocation();

  return (
    <>
      <ScrollToTop />
      <Seo path={pathname} />

      <div className="min-h-screen bg-ivory-100 pb-16 xl:pb-0">
        <Navbar />

        <main className="min-h-[60vh]">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/packages" element={<Packages />} />
              <Route path="/packages/:slug" element={<PackageDetails />} />
              <Route path="/destinations" element={<Destinations />} />
              <Route path="/destinations/:slug" element={<DestinationDetails />} />
              <Route path="/services" element={<Services />} />
              <Route path="/transportation" element={<Transportation />} />
              <Route path="/hotels" element={<Hotels />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/reviews" element={<Reviews />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/customize-tour" element={<CustomizeTour />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>

        <Suspense fallback={null}>
          <Footer />
        </Suspense>
        <WhatsAppButton />
        <MobileConversionBar />
      </div>
      {snowfall}
    </>
  );
}
