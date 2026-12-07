import { Suspense } from 'react';
import { Compass, ShieldCheck, Car, Headphones } from '@lankova/icons';
import { Hero } from '../components/home/Hero';

import { lazyWhenVisible } from '../utils/lazyWhenVisible';

const HomeBelowFold = lazyWhenVisible(() => import('../components/home/HomeBelowFold'), '.home-sections');

export function Home() {
  return (
    <div>
      {/* 1. CINEMATIC HERO WITH SHOWCASE */}
      <Hero />

      {/* 2. TRUST HIGHLIGHTS BAR */}
      <section className="bg-forest-900 border-y border-forest-800/40 py-6 text-ivory-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row items-center gap-3 justify-center sm:justify-start">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-500/20 text-gold-400">
                <Car size={20} strokeWidth={2} />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-bold text-white tracking-wide">Private Tours Only</p>
                <p className="text-[11px] text-ivory-100/60">No shared coaches or strangers</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 justify-center sm:justify-start">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-500/20 text-gold-400">
                <ShieldCheck size={20} strokeWidth={2} />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-bold text-white tracking-wide">Licensed Drivers</p>
                <p className="text-[11px] text-ivory-100/60">English-speaking tourism pros</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 justify-center sm:justify-start">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-500/20 text-gold-400">
                <Compass size={20} strokeWidth={2} />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-bold text-white tracking-wide">Tailor-Made Routes</p>
                <p className="text-[11px] text-ivory-100/60">Customized to your schedule</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 justify-center sm:justify-start">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-500/20 text-gold-400">
                <Headphones size={20} strokeWidth={2} />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-bold text-white tracking-wide">24/7 Island Support</p>
                <p className="text-[11px] text-ivory-100/60">Direct WhatsApp coordinator</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Suspense fallback={<div className="min-h-screen bg-ivory-100" />}>
        <HomeBelowFold />
      </Suspense>
    </div>
  );
}

export default Home;
