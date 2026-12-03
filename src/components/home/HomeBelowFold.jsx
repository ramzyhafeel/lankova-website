import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  MessageCircle,
  ShieldCheck,
  Clock,
  Car,
  Headphones,
  CheckCircle2,
  ArrowRight,
  Navigation,
  GitFork,
  BookOpen,
  Calendar,
  Star,
  Users,
  ExternalLink,
} from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { PackageCard } from '../ui/PackageCard';
import { TravelStylePricing } from '../ui/TravelStylePricing';
import { VehicleCard } from '../ui/VehicleCard';
import { ReviewCard, GoogleIcon } from '../ui/ReviewCard';
import { FAQAccordion } from '../ui/FAQAccordion';
import { Reveal } from '../ui/Reveal';
import { packages } from '../../data/packages';
import { vehicles } from '../../data/vehicles';
import { reviews } from '../../data/reviews';
import { destinations, faqs } from '../../data/destinations';
import { hotelTiers } from '../../data/hotels';
import { site } from '../../data/site';
import { createWhatsAppLink, whatsappMessages } from '../../lib/whatsapp';

const whyChooseFeatures = [
  {
    icon: Navigation,
    title: 'Authentic Local Insight',
    description: 'We know every scenic backroad, hidden waterfall, and peaceful viewpoint across Sri Lanka.',
  },
  {
    icon: ShieldCheck,
    title: 'Licensed Chauffeur Guides',
    description: 'Courteous, English-speaking professional drivers dedicated to passenger safety and comfort.',
  },
  {
    icon: Clock,
    title: 'Flexible, Tailored Routing',
    description: 'Travel at your own pace without rigid bus schedules. Your journey unfolds your way.',
  },
  {
    icon: GitFork,
    title: 'Direct Personal Service',
    description: 'One-on-one communication with your dedicated Sri Lanka travel coordinator on WhatsApp.',
  },
  {
    icon: Car,
    title: 'Modern Climate-Controlled Fleet',
    description: 'Immaculate, air-conditioned sedans, SUVs, and luxury vans with ample luggage space.',
  },
  {
    icon: Headphones,
    title: '24/7 Island-Wide Assistance',
    description: 'From airport pickup until your departure gate, our team is always on call for you.',
  },
];

const howItWorksSteps = [
  {
    step: '01',
    icon: MessageCircle,
    title: 'Tell Us Your Vision',
    description: 'Share your travel dates, preferred pace, party size, and places you would love to visit.',
  },
  {
    step: '02',
    icon: BookOpen,
    title: 'Custom Itinerary Design',
    description: 'We draft a personalized, seamless route proposal with vehicle options and transparent pricing.',
  },
  {
    step: '03',
    icon: CheckCircle2,
    title: 'Confirm with Ease',
    description: 'Fine-tune your schedule with your travel specialist. No stressful commitments.',
  },
  {
    step: '04',
    icon: Compass,
    title: 'Explore with Confidence',
    description: 'Your private driver welcomes you at CMB Airport for an unforgettable Sri Lankan journey.',
  },
];

export default function HomeBelowFold() {
  const [activeDuration, setActiveDuration] = useState('All');

  const featuredSlugs = [
    '3-day-sri-lanka',
    '5-day-sri-lanka',
    '7-day-sri-lanka',
    '10-day-sri-lanka',
    '14-day-sri-lanka',
    '6-day-sri-lanka',
  ];
  const featuredPackages = featuredSlugs
    .map((s) => packages.find((p) => p.slug === s))
    .filter(Boolean);
  const filteredPackages =
    activeDuration === 'All'
      ? featuredPackages
      : packages.filter((p) => `${p.days} Days` === activeDuration);

  return (
    <div className="home-sections">
      {/* 3. INTRODUCTION / ABOUT LANKOVA */}
      <section className="py-16 sm:py-24 bg-ivory-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <Reveal>
              <SectionHeader
                align="left"
                eyebrow="About Lankova Travel & Tours"
                title="Sri Lanka, Experienced with Grace & Comfort"
                subtitle="Lankova Travel & Tours is a dedicated Sri Lanka tour operator crafting personalized journeys with private tours, tailor-made travel packages, and dependable chauffeur transportation. From Sigiriya and Kandy to Ella, Yala wildlife safaris, and pristine southern beaches, every itinerary is designed around you."
              />

              <div className="mt-6 space-y-3.5 text-xs sm:text-sm text-forest-950/75 leading-relaxed">
                <p>
                  As an island-wide private travel agency, we eliminate the stress of foreign driving, erratic train timetables, and impersonal tour buses. With your dedicated air-conditioned vehicle and licensed English-speaking driver, discover Sri Lanka with authentic local knowledge, total flexibility, and warm hospitality.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-forest-950 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-sm hover:bg-gold-500 hover:text-forest-950 transition-all"
                >
                  <span>Learn More About Us</span>
                  <ArrowRight size={14} />
                </Link>

                <Link
                  to="/customize-tour"
                  className="inline-flex items-center gap-2 rounded-full border border-forest-800/30 bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-forest-950 hover:bg-forest-950 hover:text-white transition-all"
                >
                  <span>Design Your Trip</span>
                </Link>
              </div>
            </Reveal>

            {/* Visual Mosaic */}
            <Reveal delay={150}>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="overflow-hidden rounded-2xl shadow-md h-56 sm:h-64">
                    <img
                      src="/hero/optimized/sigiriya-rock-fortress-480.webp"
                      srcSet="/hero/optimized/sigiriya-rock-fortress-480.webp 480w, /hero/optimized/sigiriya-rock-fortress-800.webp 800w"
                      sizes="(min-width: 1024px) 280px, 45vw"
                      alt="Sigiriya Rock Fortress UNESCO World Heritage Site in Sri Lanka"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                  <div className="overflow-hidden rounded-2xl shadow-md h-40 sm:h-48">
                    <img
                      src="/images/optimized/dest-udawalawe.webp"
                      alt="Wild elephants on a private Sri Lanka wildlife safari tour with Lankova"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="overflow-hidden rounded-2xl shadow-md h-40 sm:h-48">
                    <img
                      src="/hero/optimized/ella-nine-arch-bridge-480.webp"
                      srcSet="/hero/optimized/ella-nine-arch-bridge-480.webp 480w, /hero/optimized/ella-nine-arch-bridge-800.webp 800w"
                      sizes="(min-width: 1024px) 280px, 45vw"
                      alt="Nine Arch Bridge in Ella, Sri Lanka with scenic mountain railway"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                  <div className="overflow-hidden rounded-2xl shadow-md h-56 sm:h-64">
                    <img
                      src="/hero/optimized/galle-fort-lighthouse-480.webp"
                      srcSet="/hero/optimized/galle-fort-lighthouse-480.webp 480w, /hero/optimized/galle-fort-lighthouse-800.webp 800w"
                      sizes="(min-width: 1024px) 280px, 45vw"
                      alt="Historic Galle Fort Lighthouse on the southern coast of Sri Lanka"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. POPULAR PACKAGES */}
      <section className="py-16 sm:py-24 bg-white border-t border-forest-800/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Curated Itineraries"
              title="Handcrafted Sri Lanka Tour Packages"
              subtitle="From brief 3-day cultural highlights to 14-day comprehensive expeditions, explore our most popular chauffeured journeys."
            />
          </Reveal>

          {/* Travel Style Pricing */}
          <div className="mt-10">
            <TravelStylePricing compact />
          </div>

          {/* Duration Filter Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {['All', '3 Days', '4 Days', '5 Days', '7 Days', '10 Days', '14 Days'].map((d) => (
              <button
                key={d}
                onClick={() => setActiveDuration(d)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide transition-all ${
                  activeDuration === d
                    ? 'bg-forest-950 text-gold-400 shadow-sm scale-105'
                    : 'bg-ivory-200 text-forest-950/70 hover:bg-forest-900 hover:text-white'
                }`}
              >
                {d}
              </button>
            ))}
          </div>

          {/* Cards Grid */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredPackages.map((pkg, i) => (
              <Reveal key={pkg.slug} delay={i * 70}>
                <PackageCard pkg={pkg} compact />
              </Reveal>
            ))}
          </div>

          {/* View All Action */}
          <div className="mt-12 text-center">
            <Link
              to="/packages"
              className="inline-flex items-center gap-2 rounded-full bg-forest-950 px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-gold-500 hover:text-forest-950 transition-all shadow-md active:scale-95"
            >
              <span>View All {packages.length} Tour Packages</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. WHY TRAVEL WITH LANKOVA */}
      <section className="py-16 sm:py-24 bg-forest-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#d4ab48_1px,transparent_1px)] [background-size:24px_24px] opacity-5 pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              light={true}
              eyebrow="The Lankova Standard"
              title="Why Travelers Choose Lankova"
              subtitle="We combine bespoke route planning with seasoned private chauffeurs to guarantee peace of mind."
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {whyChooseFeatures.map((feat, i) => {
              const Icon = feat.icon;
              return (
                <Reveal key={feat.title} delay={i * 80}>
                  <div className="h-full rounded-2xl border border-forest-800/60 bg-forest-900/60 p-6 backdrop-blur-sm transition-all duration-300 hover:border-gold-400/40 hover:-translate-y-1">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-400/15 text-gold-400 border border-gold-400/30 mb-4">
                      <Icon size={22} strokeWidth={2} />
                    </div>
                    <h3 className="font-serif text-lg font-bold text-white mb-2">{feat.title}</h3>
                    <p className="text-xs sm:text-sm text-ivory-100/70 leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. HOW IT WORKS */}
      <section className="py-16 sm:py-24 bg-ivory-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Seamless Booking"
              title="How Your Private Tour Works"
              subtitle="From initial concept to arrival in Sri Lanka, we keep your booking effortless."
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {howItWorksSteps.map((step, i) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.step} delay={i * 80}>
                  <div className="relative card-luxury h-full rounded-2xl bg-white p-6 border border-forest-800/10 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-serif text-2xl font-bold text-gold-800">
                          {step.step}
                        </span>
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-900/5 text-forest-900">
                          <Icon size={18} strokeWidth={2} />
                        </div>
                      </div>

                      <h3 className="font-serif text-base sm:text-lg font-bold text-forest-950 mb-2">
                        {step.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-forest-950/70 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. PRIVATE FLEET PREVIEW */}
      <section className="py-16 sm:py-24 bg-white border-t border-forest-800/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Comfort On The Road"
              title="Our Private Vehicle Fleet"
              subtitle="Travel smoothly in pristine, air-conditioned comfort with dedicated luggage capacity and courteous drivers."
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {vehicles.map((v, i) => (
              <Reveal key={v.id} delay={i * 70}>
                <VehicleCard vehicle={v} compact />
              </Reveal>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/transportation"
              className="inline-flex items-center gap-2 rounded-full border border-forest-800/30 bg-ivory-50 px-6 py-3 text-xs font-bold uppercase tracking-wider text-forest-950 hover:bg-forest-950 hover:text-white transition-all"
            >
              <span>Explore All Transportation &amp; Airport Services</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. HANDPICKED ACCOMMODATIONS (3-STAR, 4-STAR & 5-STAR) */}
      <section className="py-16 sm:py-24 bg-ivory-100 border-t border-forest-800/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Curated Comfort"
              title="3-Star, 4-Star & 5-Star Hotel Arrangements"
              subtitle="No rigid hotel rosters. We arrange vetted, handpicked accommodations across Sri Lanka tailored precisely to your budget and comfort."
            />
          </Reveal>

          {/* 3 Tier Summary Cards */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {hotelTiers.map((tier, i) => (
              <Reveal key={tier.id} delay={i * 80}>
                <article className="card-luxury h-full p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-gold-800">
                    {tier.stars}-Star · {tier.budgetLabel}{tier.popular ? ' · Popular' : ''}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-bold text-forest-950">{tier.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-forest-950/80">{tier.description}</p>
                  <ul className="my-5 list-disc space-y-1 pl-5 text-sm text-forest-950/85 marker:text-gold-800">
                    {tier.features.slice(0, 4).map((feature) => <li key={feature}>{feature}</li>)}
                  </ul>
                  <Link to="/hotels" className="inline-block py-2 text-sm font-bold text-forest-900 underline underline-offset-4">
                    Explore {tier.stars}-Star Arrangements
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Bottom Actions */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4 text-center">
            <Link
              to="/hotels"
              className="inline-flex items-center gap-2 rounded-full bg-forest-950 px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-gold-500 hover:text-forest-950 transition-all shadow-md active:scale-95"
            >
              <span>View All Accommodation Details &amp; Pricing</span>
              <ArrowRight size={14} />
            </Link>

            <Link
              to="/customize-tour"
              className="inline-flex items-center gap-2 rounded-full border border-forest-800/30 bg-white px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-forest-950 hover:bg-forest-900 hover:text-white transition-all"
            >
              <span>Customize With Preferred Hotel Tier</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 9. DESTINATIONS SHOWCASE */}
      <section className="py-16 sm:py-24 bg-ivory-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Explore Sri Lanka"
              title="Iconic Island Destinations"
              subtitle="Ancient royal citadels, mist-shrouded mountain peaks, and sun-kissed Indian Ocean shores."
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
            {destinations.slice(0, 6).map((dest, i) => (
              <Reveal key={dest.slug || dest.name} delay={i * 50}>
                <Link
                  to={`/destinations/${dest.slug}`}
                  className="group relative h-48 sm:h-64 rounded-2xl overflow-hidden block shadow-sm hover:shadow-lg transition-all"
                >
                  <img
                    src={dest.image}
                    alt={`${dest.name}, Sri Lanka - Tours & Travel Experiences with Lankova`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/30 to-transparent" />
                  <div className="absolute inset-0 p-3 flex flex-col justify-end text-white">
                    <span className="text-[10px] uppercase font-bold text-gold-400 tracking-wider">
                      {dest.region}
                    </span>
                    <h3 className="font-serif text-sm sm:text-base font-bold text-white drop-shadow-sm group-hover:text-gold-300 transition-colors">
                      {dest.name}
                    </h3>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/destinations"
              className="inline-flex items-center gap-2 rounded-full bg-forest-950 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-gold-500 hover:text-forest-950 transition-all shadow-md"
            >
              <span>View All 15 Sri Lanka Destinations</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* 10. TRAVELER REVIEWS */}
      <section className="py-16 sm:py-24 bg-white border-t border-forest-800/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-900/5 border border-forest-800/10 text-forest-900 text-xs font-semibold mb-3">
                <GoogleIcon className="w-4 h-4" />
                <span>Verified 5.0 Star Google Reviews</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest-950">
                Stories from International Travelers
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-forest-950/70 leading-relaxed">
                Read real experiences from travelers who explored the wonders of Sri Lanka with Mr. Sumeth and the Lankova team.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {reviews.slice(0, 3).map((rev, i) => (
              <Reveal key={rev.id || i} delay={i * 80}>
                <ReviewCard review={rev} />
              </Reveal>
            ))}
          </div>

          <div className="mt-12 text-center flex flex-wrap justify-center items-center gap-4 sm:gap-6">
            <a
              href={site.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-forest-900 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-forest-800 transition-all shadow-sm"
            >
              <GoogleIcon className="w-4 h-4" />
              <span>See Reviews on Google</span>
              <ExternalLink size={12} />
            </a>

            <a
              href={site.googleWriteReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-forest-800/20 bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-forest-900 hover:bg-forest-50 transition-all shadow-sm"
            >
              <Star size={14} className="text-gold-500 fill-gold-500" />
              <span>Write a Review</span>
              <ExternalLink size={12} />
            </a>

            <Link
              to="/reviews"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-forest-900 hover:text-gold-600 transition-colors"
            >
              <span>Read Full Reviews</span>
              <ArrowRight size={14} />
            </Link>

            <span className="text-forest-800/30 hidden sm:inline">&bull;</span>

            <Link
              to="/gallery"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold-800 hover:text-forest-950 transition-colors"
            >
              <Users size={14} className="text-gold-700" />
              <span>See Real Guest Photos</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* 11. FINAL CALL TO ACTION BANNER */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-forest-950 via-forest-900 to-forest-950 text-white relative overflow-hidden">
        <div className="relative mx-auto max-w-4xl px-4 text-center">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.25em] text-gold-400">
            Ready to Begin Your Sri Lanka Journey?
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mt-3 mb-4 leading-tight">
            Let Us Craft Your Ideal Holiday
          </h2>
          <p className="mx-auto max-w-2xl text-xs sm:text-base text-ivory-100/80 leading-relaxed font-normal mb-8">
            Reach out directly on WhatsApp or build your custom route in minutes. We respond promptly with thoughtful advice and bespoke pricing.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/customize-tour"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-500 to-gold-400 px-8 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-forest-950 shadow-lg hover:from-gold-400 hover:to-gold-300 transition-all active:scale-95"
            >
              <Calendar size={16} strokeWidth={2.4} />
              <span>Plan Your Trip Online</span>
            </Link>

            <a
              href={createWhatsAppLink(whatsappMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-950/50 backdrop-blur-md px-7 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-emerald-300 hover:bg-emerald-900/60 transition-all active:scale-95"
            >
              <MessageCircle size={17} className="text-emerald-400" />
              <span>WhatsApp Inquire</span>
            </a>
          </div>
        </div>
      </section>

      {/* 12. FAQ SECTION */}
      <section className="py-16 sm:py-24 bg-ivory-100">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Reveal>
            <SectionHeader
              eyebrow="Clear Answers"
              title="Frequently Asked Questions"
              subtitle="Everything you need to know about booking private tours and chauffeur transportation in Sri Lanka."
            />
          </Reveal>

          <div className="mt-12">
            <FAQAccordion faqs={faqs} />
          </div>
        </div>
      </section>
    </div>
  );
}
