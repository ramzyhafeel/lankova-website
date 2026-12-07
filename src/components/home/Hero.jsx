import { useState, useEffect } from 'react';
import {
  ShieldCheck,
  UserCheck,
  Star,
  Shield,
  Users,
  Headphones,
} from '@lankova/icons';
import { HeroFirstEyeShowcase } from './HeroFirstEyeShowcase';
import { TripAdvisorBadge } from '../ui/TripAdvisorBadge';

const heroPlaces = [
  {
    id: 'sigiriya',
    name: 'Sigiriya Rock Fortress',
    shortName: 'Sigiriya',
    image: '/hero/optimized/sigiriya-scenic-1200.webp',
    srcSet: '/hero/optimized/sigiriya-scenic-800.webp 800w, /hero/optimized/sigiriya-scenic-1200.webp 1200w',
    kenBurnsClass: 'animate-drone-push',
  },
  {
    id: 'ella',
    name: 'Nine Arch Bridge, Ella',
    shortName: 'Ella',
    image: '/hero/optimized/ella-nine-arch-bridge-1200.webp',
    srcSet: '/hero/optimized/ella-nine-arch-bridge-800.webp 800w, /hero/optimized/ella-nine-arch-bridge-1200.webp 1200w',
    kenBurnsClass: 'animate-drone-right',
  },
  {
    id: 'galle',
    name: 'Galle Fort & Lighthouse',
    shortName: 'Galle',
    image: '/hero/optimized/galle-fort-lighthouse-1200.webp',
    srcSet: '/hero/optimized/galle-fort-lighthouse-800.webp 800w, /hero/optimized/galle-fort-lighthouse-1200.webp 1200w',
    kenBurnsClass: 'animate-drone-pull',
  },
  {
    id: 'kandy',
    name: 'Temple of the Sacred Tooth',
    shortName: 'Kandy',
    image: '/hero/optimized/kandy-dalada-maligawa-1200.webp',
    srcSet: '/hero/optimized/kandy-dalada-maligawa-800.webp 800w, /hero/optimized/kandy-dalada-maligawa-1200.webp 1200w',
    kenBurnsClass: 'animate-drone-left',
  },
  {
    id: 'bentota',
    name: 'Madu River Mangrove Safari',
    shortName: 'Bentota',
    image: '/hero/optimized/bentota-madu-river-1200.webp',
    srcSet: '/hero/optimized/bentota-madu-river-800.webp 800w, /hero/optimized/bentota-madu-river-1200.webp 1200w',
    kenBurnsClass: 'animate-drone-push',
  },
  {
    id: 'arugam-bay',
    name: 'Arugam Bay Golden Coast',
    shortName: 'Arugam Bay',
    image: '/hero/optimized/arugam-bay-beach-1200.webp',
    srcSet: '/hero/optimized/arugam-bay-beach-800.webp 800w, /hero/optimized/arugam-bay-beach-1200.webp 1200w',
    kenBurnsClass: 'animate-drone-right',
  },
  {
    id: 'trincomalee',
    name: 'Swami Rock & Koneswaram',
    shortName: 'Trincomalee',
    image: '/hero/optimized/trincomalee-koneswaram-1200.webp',
    srcSet: '/hero/optimized/trincomalee-koneswaram-800.webp 800w, /hero/optimized/trincomalee-koneswaram-1200.webp 1200w',
    kenBurnsClass: 'animate-drone-pull',
  },
  {
    id: 'colombo',
    name: 'Colombo Lotus Tower',
    shortName: 'Colombo',
    image: '/hero/optimized/colombo-lotus-tower-1200.webp',
    srcSet: '/hero/optimized/colombo-lotus-tower-800.webp 800w, /hero/optimized/colombo-lotus-tower-1200.webp 1200w',
    kenBurnsClass: 'animate-drone-left',
  },
];

export function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [preloadNext, setPreloadNext] = useState(false);

  // Defer secondary slides & Ken Burns animation until after initial LCP paint
  useEffect(() => {
    // Keep the scenic first image on phones and for reduced-motion visitors.
    if (!window.matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)').matches) return;
    const preloadTimer = setTimeout(() => setPreloadNext(true), 1500);
    return () => clearTimeout(preloadTimer);
  }, []);

  useEffect(() => {
    if (isPaused || !window.matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)').matches) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroPlaces.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused]);

  const nextIndex = (currentIndex + 1) % heroPlaces.length;

  return (
    <section
      className="relative overflow-hidden bg-forest-950 pt-16 sm:pt-18 lg:pt-20 pb-8 sm:pb-10"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background Scenic Landscape Images with 1400ms Cross-Dissolve & Steady Drone Motion */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-forest-950 pointer-events-none">
        {heroPlaces.map((place, idx) => {
          const isCurrent = idx === currentIndex;
          const shouldRender = isCurrent || (preloadNext && idx === nextIndex);
          if (!shouldRender) return null;
          return (
            <div
              key={place.id}
              className={`absolute inset-0 transition-opacity duration-[1400ms] ease-in-out ${
                isCurrent ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <picture className="block h-full w-full">
                {idx === 0 && (
                  <>
                    <source media="(max-width: 639px)" type="image/avif" srcSet="/hero/optimized/sigiriya-mobile-440.avif 440w, /hero/optimized/sigiriya-mobile-760.avif 760w" sizes="100vw" />
                    <source media="(max-width: 639px)" type="image/webp" srcSet="/hero/optimized/sigiriya-mobile-440.webp 440w, /hero/optimized/sigiriya-mobile-760.webp 760w" sizes="100vw" />
                  </>
                )}
                <source type="image/avif" srcSet={place.srcSet.replaceAll('.webp', '.avif')} sizes="100vw" />
              <img
                src={place.image}
                srcSet={place.srcSet}
                sizes={place.srcSet ? '100vw' : undefined}
                alt={`${place.name} in Sri Lanka - Lankova Travel & Tours`}
                width={1200}
                height={896}
                fetchPriority={idx === 0 ? 'auto' : 'low'}
                decoding="async"
                className={`h-full w-full object-cover object-center ${idx === 0 ? '' : 'opacity-70'} ${
                  isCurrent && (preloadNext || idx > 0) ? place.kenBurnsClass : ''
                }`}
              />
              </picture>
              {idx > 0 && <div className="hero-shading absolute inset-0" />}
            </div>
          );
        })}

      </div>

      {/* Content Container */}
      <div className="relative z-30 w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 text-center">
        {/* Top Hero Headline & Intro Area (Compact for Above-The-Fold First View) */}
        <div className="pt-1 pb-1.5 sm:pb-2 max-w-3xl text-center mx-auto">
          {/* Serif Luxury Headline */}
          <h1 className="font-serif text-2xl sm:text-4xl lg:text-[2.85rem] font-bold tracking-tight text-white leading-[1.12]">
            Private Sri Lanka Tours with{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-amber-300 font-extrabold inline-block">
              Lankova
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-1 max-w-xl mx-auto text-[11.5px] sm:text-xs lg:text-sm text-ivory-100/90 leading-relaxed font-normal">
            Tailor-made tour packages, private drivers, and authentic travel experiences across Sri Lanka.
          </p>

          {/* Highlighted Trust Points Bar (Professional High-Visibility UI) */}
          <div className="mt-2 sm:mt-2.5 inline-flex items-center justify-center flex-wrap sm:flex-nowrap gap-1 sm:gap-0 px-2 sm:px-3 py-1 rounded-full bg-forest-950/92 sm:bg-forest-950/85 border border-gold-400/45 shadow-[0_4px_20px_rgba(0,0,0,0.4)]">
            {/* Safe & Reliable */}
            <div className="px-2 sm:px-3 py-0.5 flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-semibold text-white">
              <span className="flex h-5 w-5 sm:h-5.5 sm:w-5.5 items-center justify-center rounded-full bg-gold-400/25 text-gold-400 border border-gold-400/50 shadow-xs shrink-0">
                <ShieldCheck size={12} strokeWidth={2.4} />
              </span>
              <span className="tracking-wide whitespace-nowrap">Safe &amp; Reliable</span>
            </div>

            <span className="hidden sm:block h-3.5 w-px bg-gold-400/35" />

            {/* Local Expertise */}
            <div className="px-2 sm:px-3 py-0.5 flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-semibold text-white">
              <span className="flex h-5 w-5 sm:h-5.5 sm:w-5.5 items-center justify-center rounded-full bg-gold-400/25 text-gold-400 border border-gold-400/50 shadow-xs shrink-0">
                <UserCheck size={12} strokeWidth={2.4} />
              </span>
              <span className="tracking-wide whitespace-nowrap">Local Expertise</span>
            </div>

            <span className="hidden sm:block h-3.5 w-px bg-gold-400/35" />

            {/* 5.0+ Reviews */}
            <div className="px-2 sm:px-3 py-0.5 flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-bold text-gold-300">
              <span className="flex h-5 w-5 sm:h-5.5 sm:w-5.5 items-center justify-center rounded-full bg-gold-400/25 text-gold-400 border border-gold-400/50 shadow-xs shrink-0">
                <Star size={12} className="fill-gold-400 text-gold-400" />
              </span>
              <span className="tracking-wide whitespace-nowrap">5.0+ Reviews</span>
            </div>
          </div>
        </div>

        {/* Floating Curved Luxury Ivory Sheet ("1st eye" Services & Popular Packages Showcase Box) */}
        <div className="w-full mt-2 sm:mt-2.5">
          <HeroFirstEyeShowcase />
        </div>

        {/* Bottom Dark Area: Bottom Trust Badges, TripAdvisor Badge & Italic Quote */}
        <div className="w-full max-w-4xl mx-auto mt-6 sm:mt-8 text-center">
          {/* Bottom 3 Trust Badges (Government Licensed | Trusted by Travelers | 24/7 Support) */}
          <div className="flex flex-wrap items-center justify-center divide-x divide-white/20 text-[10.5px] sm:text-xs font-semibold text-ivory-100/85">
            <div className="px-3 sm:px-5 flex items-center gap-1.5">
              <Shield size={15} className="text-gold-400 shrink-0" strokeWidth={2} />
              <span>Government Licensed</span>
            </div>
            <div className="px-3 sm:px-5 flex items-center gap-1.5">
              <Users size={15} className="text-gold-400 shrink-0" strokeWidth={2} />
              <span>Trusted by Travelers</span>
            </div>
            <div className="px-3 sm:px-5 flex items-center gap-1.5">
              <Headphones size={15} className="text-gold-400 shrink-0" strokeWidth={2} />
              <span>24/7 Support</span>
            </div>
          </div>

          {/* Dedicated TripAdvisor Verification Showcase */}
          <div className="mt-6 sm:mt-8 w-full max-w-xl mx-auto rounded-2xl bg-forest-900/80 sm:bg-forest-900/80 border border-gold-400/30 p-5 sm:p-6 shadow-2xl flex flex-col items-center justify-center text-center">
            {/* Verified Tour Operator Accreditation Pill */}
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gold-400/15 border border-gold-400/35 text-[10.5px] sm:text-xs font-bold uppercase tracking-wider text-gold-300 shadow-sm mb-2">
              <ShieldCheck size={14} className="text-gold-400 shrink-0" />
              <span>Verified Tour Operator Accreditation</span>
            </div>

            {/* Recognized on TripAdvisor Heading */}
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-white tracking-wide mb-1.5">
              Recognized on TripAdvisor
            </h2>

            <p className="text-xs text-ivory-100/75 max-w-md mx-auto mb-4 leading-relaxed">
              Read authentic feedback, traveler ratings, and recommendations from guests worldwide who discovered Sri Lanka with Lankova Travel &amp; Tours.
            </p>

            {/* TripAdvisor Badge */}
            <div className="p-1 rounded-2xl bg-gradient-to-b from-gold-400/35 via-white/10 to-transparent shadow-xl">
              <TripAdvisorBadge uniq="148" />
            </div>
          </div>

          {/* Signature Quote */}
          <blockquote className="mt-5 sm:mt-6 hero-quote italic text-sm sm:text-base lg:text-lg text-ivory-100/90 max-w-xl mx-auto leading-relaxed">
            “Your journey is not just transportation. It is your Sri Lankan experience.”
          </blockquote>

          {/* Gold Decorative Flourish Ornament */}
          <div className="mt-2.5 flex items-center justify-center gap-2 text-gold-400/80">
            <span className="h-[1px] w-8 sm:w-12 bg-gradient-to-r from-transparent to-gold-400/70" />
            <svg width="24" height="12" viewBox="0 0 24 12" fill="currentColor" className="text-gold-400">
              <path d="M12 0L14.5 4.5L19 6L14.5 7.5L12 12L9.5 7.5L5 6L9.5 4.5L12 0Z" />
            </svg>
            <span className="h-[1px] w-8 sm:w-12 bg-gradient-to-l from-transparent to-gold-400/70" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
