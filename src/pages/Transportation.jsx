import { Link } from 'react-router-dom';
import { Plane, ArrowRight, ShieldCheck, Check, Sparkles, Utensils, Bed } from '@lankova/icons';
import { PageHero } from '../components/ui/PageHero';
import { SectionHeader } from '../components/ui/SectionHeader';
import { VehicleCard } from '../components/ui/VehicleCard';
import { FAQAccordion } from '../components/ui/FAQAccordion';
import { Reveal } from '../components/ui/Reveal';
import { JourneyLine } from '../components/ui/JourneyLine';
import { vehicles } from '../data/vehicles';
import { faqs } from '../data/destinations';
import { createWhatsAppLink, whatsappMessages } from '../lib/whatsapp';

const transferTypes = [
  { title: 'Airport Transfers', desc: 'Punctual private pickup and drop-off at Bandaranaike International Airport (CMB) with flight tracking.' },
  { title: 'Point-to-Point Transfers', desc: 'Direct hotel-to-hotel and city-to-city transfers across Sri Lanka without public transit delays.' },
  { title: 'Day Tours & Excursions', desc: 'Explore a historic citadel, safari park, or beach town in a single day with your private driver.' },
  { title: 'Multi-Day Driver Hire', desc: 'Hire a dedicated air-conditioned vehicle and chauffeur guide for several days of flexible touring.' },
  { title: 'Bespoke Custom Routes', desc: 'Tell us your exact schedule, stops, and accommodations — we take care of every single kilometer.' },
];

const airportSteps = [
  'Send your arrival date, flight number & hotel destination',
  'Your chauffeur monitors your flight status in real time for delays',
  'Meet your driver directly inside the CMB arrivals terminal with a custom name board',
  'Relax in air-conditioned comfort as you are driven straight to your hotel',
];

export function Transportation() {
  return (
    <div>
      <PageHero
        eyebrow="Private Transportation"
        title="Sri Lanka, with Your Own Private Driver"
        subtitle="Already planned your holiday? Let our courteous, licensed chauffeurs take care of every kilometer in comfort and style."
        image="/hero/galle-fort-lighthouse.jpg"
      />

      {/* Transfer Types */}
      <section className="py-16 sm:py-24 bg-ivory-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Flexible Services"
              title="Every Form of Private Transport"
              subtitle="Whether you need a quick airport transfer or an island-wide chauffeur for two weeks, we provide modern vehicles and transparent rates."
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {transferTypes.map((t, i) => (
              <Reveal key={t.title} delay={i * 60}>
                <div className="card-luxury h-full rounded-2xl bg-white p-6 border border-forest-800/10 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-lg font-bold text-forest-950 mb-2">{t.title}</h3>
                    <p className="text-xs sm:text-sm text-forest-950/70 leading-relaxed">{t.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Transport Per Person Rates */}
          <Reveal delay={200}>
            <div className="mt-14 rounded-3xl border border-forest-800/12 bg-white p-6 sm:p-8 shadow-sm">
              <div className="text-center mb-6">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-600 block mb-1">
                  Transparent Multi-Day Rates
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-forest-950">
                  Private Transport Per Person Pricing
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-forest-950/70">
                  Includes dedicated air-conditioned vehicle, licensed English-speaking chauffeur, fuel, highway tolls &amp; airport transfers.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
                {[
                  { days: '3 Days', price: 33 },
                  { days: '5 Days', price: 30 },
                  { days: '7 Days', price: 27 },
                  { days: '10 Days', price: 25 },
                ].map((tier) => (
                  <div
                    key={tier.days}
                    className="rounded-2xl border border-forest-800/10 bg-ivory-50 p-4 text-center transition-all hover:border-gold-400 hover:bg-white hover:shadow-sm"
                  >
                    <span className="text-xs font-bold uppercase tracking-wider text-forest-800 block">
                      {tier.days}
                    </span>
                    <p className="font-serif text-2xl sm:text-3xl font-extrabold text-forest-950 mt-1">
                      ${tier.price}
                    </p>
                    <span className="text-[11px] text-forest-950/60 mt-0.5 block">
                      per person
                    </span>
                  </div>
                ))}
              </div>

              {/* Half Board Upgrade Banner */}
              <div className="mt-8 rounded-2xl border-2 border-gold-400/50 bg-gradient-to-r from-forest-950 via-forest-900 to-forest-950 p-5 text-white flex flex-col md:flex-row items-center justify-between gap-4 shadow-md">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-400/20 text-gold-400 border border-gold-400/40">
                    <Sparkles size={20} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-black uppercase tracking-widest text-gold-400">
                        Smart Traveler Upgrade • Best Value
                      </span>
                      <span className="rounded bg-emerald-600 px-1.5 py-0.2 text-[9px] font-bold uppercase tracking-tight text-white">
                        Transport Included
                      </span>
                    </div>
                    <h4 className="font-serif text-lg font-bold text-white mt-0.5">
                      Want Hotel Stays &amp; Daily Dinner/Breakfast Included Too?
                    </h4>
                    <p className="text-xs text-ivory-100/75 leading-relaxed">
                      Upgrade to our all-in-one <strong className="text-white">Half Board Package</strong>: includes your private A/C vehicle &amp; chauffeur PLUS verified 3★, 4★, or 5★ hotels and two hot meals daily from just <span className="font-bold text-gold-300">$55/person</span>.
                    </p>
                  </div>
                </div>

                <Link
                  to="/hotels"
                  className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-gold-500 to-gold-400 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-forest-950 hover:from-gold-400 hover:to-gold-300 transition-all shadow-sm whitespace-nowrap active:scale-95"
                >
                  <span>Explore Half Board</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Airport Transfers Highlight */}
      <section className="py-16 sm:py-24 bg-forest-950 text-white relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <Reveal>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-400/20 text-gold-400 border border-gold-400/40 mb-6">
                <Plane size={24} strokeWidth={2} />
              </div>

              <span className="text-xs font-bold uppercase tracking-widest text-gold-400 block mb-2">
                24/7 Bandaranaike International Airport (CMB)
              </span>

              <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                Arriving in Sri Lanka? Let Us Welcome You.
              </h2>

              <JourneyLine className="my-4" />

              <p className="text-xs sm:text-sm text-ivory-100/80 leading-relaxed">
                Skip long taxi queues and unpredictable airport touts. Your LANKOVA chauffeur monitors your flight for delays and meets you directly inside the terminal arrivals area.
              </p>

              <div className="mt-8 space-y-3">
                {airportSteps.map((step, i) => (
                  <div key={step} className="flex items-center gap-3 text-xs sm:text-sm text-ivory-100/85">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-500/20 text-xs font-bold text-gold-400">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <a
                  href={createWhatsAppLink(whatsappMessages.airport)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-500 to-gold-400 px-7 py-3 text-xs font-bold uppercase tracking-wider text-forest-950 shadow-md hover:from-gold-400 hover:to-gold-300 transition-all active:scale-95"
                >
                  <span>Arrange Airport Pickup</span>
                  <ArrowRight size={14} />
                </a>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="overflow-hidden rounded-3xl border border-forest-800/40 shadow-2xl h-80 sm:h-96">
                <img
                  src="/images/vehicles/premium-sedan-rear.jpg"
                  alt="Lankova private tourist chauffeur vehicle in Sri Lanka"
                  className="h-full w-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Fleet Showcase */}
      <section className="py-16 sm:py-24 bg-white border-t border-forest-800/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Our Private Fleet"
              title="Choose Your Vehicle"
              subtitle="From comfortable sedans for couples to spacious high-roof vans for families — all with professional drivers."
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {vehicles.map((v, i) => (
              <Reveal key={v.id} delay={i * 70}>
                <VehicleCard vehicle={v} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-24 bg-ivory-100">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Reveal>
            <SectionHeader
              eyebrow="Frequently Asked Questions"
              title="Transportation Questions, Answered"
              subtitle="Common questions regarding driver bookings, fuel policies, and airport transfers."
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

export default Transportation;
