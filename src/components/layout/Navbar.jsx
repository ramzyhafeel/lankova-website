import { lazy, Suspense, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Compass } from '@lankova/icons';
import { navLinks } from '../../data/site';
import { createWhatsAppLink, whatsappMessages } from '../../lib/whatsapp';

const MobileMenu = lazy(() => import('./MobileMenu'));
const PlanMyTripModal = lazy(() => import('../ui/PlanMyTripModal'));

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 448 512"
      width="15"
      height="15"
      fill="currentColor"
      aria-hidden="true"
      className="text-white shrink-0"
    >
      <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
    </svg>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [planModalOpen, setPlanModalOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 navbar-glass-transition py-2 sm:py-2.5 ${
          scrolled ? 'navbar-glass-scrolled' : 'navbar-glass-top'
        }`}
      >
        <div className="header-lights" aria-hidden="true">
          <svg viewBox="0 0 240 8" preserveAspectRatio="none">
            <path d="M0 1 Q20 7 40 1 Q60 7 80 1 Q100 7 120 1 Q140 7 160 1 Q180 7 200 1 Q220 7 240 1" fill="none" stroke="#f7d27a80" />
          </svg>
          {Array.from({ length: 24 }, (_, i) => (
            <span key={i} style={{ animationDelay: `-${(i * 0.53) % 3}s` }} />
          ))}
        </div>
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-3 sm:px-6 lg:px-8">
          {/* Official Brand Logo */}
          <Link
            to="/"
            aria-label="LANKOVA Travel & Tours Homepage"
            className="shrink-0 transition-transform duration-300 hover:scale-[1.02] flex items-center"
          >
            <picture>
              <source media="(max-width: 359.98px)" srcSet="/images/optimized/lankova-icon.webp" width="40" height="40" />
              <img
                src="/images/optimized/lankova-logo.webp"
                srcSet="/images/optimized/lankova-logo-156.webp 156w, /images/optimized/lankova-logo-270.webp 270w, /images/optimized/lankova-logo.webp 400w"
                sizes="(min-width: 1280px) 186px, (min-width: 1024px) 168px, (min-width: 768px) 156px, (min-width: 640px) 144px, (min-width: 380px) 132px, 120px"
                alt="Lankova Travel & Tours - Sri Lanka Tourism Agency"
                width={186}
                height={62}
                decoding="async"
                className="block h-10 min-[380px]:h-11 sm:h-12 md:h-13 lg:h-14 xl:h-[62px] w-auto object-contain max-[360px]:rounded-md"
              />
            </picture>
          </Link>

          {/* Desktop Navigation Links */}
          <ul className="hidden lg:flex items-center flex-nowrap gap-1.5 xl:gap-3 2xl:gap-5 px-0.5 xl:px-2">
            {navLinks.map((link) => {
              const active =
                link.to === '/'
                  ? location.pathname === '/'
                  : location.pathname === link.to || location.pathname.startsWith(`${link.to}/`);

              return (
                <li key={link.label} className="relative flex items-center">
                  <Link
                    to={link.to}
                    className={`relative py-1 px-1 text-[11px] xl:text-[12.5px] 2xl:text-[13.5px] font-medium tracking-wide whitespace-nowrap transition-colors ${
                      active
                        ? 'text-gold-400 font-semibold'
                        : 'text-ivory-100/85 hover:text-gold-300'
                    }`}
                  >
                    {link.label}
                    {active && (
                      <span className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-gold-400" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right Action Group */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Real WhatsApp Button */}
            <a
              href={createWhatsAppLink(whatsappMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Lankova on WhatsApp"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#117A3B] px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-bold text-white shadow-sm transition-all duration-300 hover:bg-[#0E6631] active:scale-95 shrink-0 whitespace-nowrap"
            >
              <WhatsAppIcon />
              <span>WhatsApp</span>
            </a>

            {/* Plan My Trip Modal Trigger */}
            <button
              onClick={() => setPlanModalOpen(true)}
              className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-gold-400/50 bg-forest-900/70 px-3.5 py-1.5 sm:py-2 text-xs font-bold uppercase tracking-wider text-gold-300 shadow-sm transition-all duration-300 hover:bg-gold-400 hover:text-forest-950 active:scale-95 shrink-0 cursor-pointer whitespace-nowrap"
            >
              <Compass size={14} strokeWidth={2.2} />
              <span>Plan My Trip</span>
            </button>

            {/* Mobile Hamburger Menu Trigger */}
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open Navigation Menu"
              className="flex lg:hidden items-center justify-center p-2 text-white hover:text-gold-400 transition-colors shrink-0 cursor-pointer"
            >
              <Menu size={24} strokeWidth={2.2} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      {menuOpen && (
        <Suspense fallback={null}>
          <MobileMenu
            open={menuOpen}
            onClose={() => setMenuOpen(false)}
            onOpenPlanModal={() => {
              setMenuOpen(false);
              setPlanModalOpen(true);
            }}
          />
        </Suspense>
      )}

      {/* Plan My Trip Modal */}
      {planModalOpen && (
        <Suspense fallback={null}>
          <PlanMyTripModal
            isOpen={planModalOpen}
            onClose={() => setPlanModalOpen(false)}
          />
        </Suspense>
      )}
    </>
  );
}

export default Navbar;
