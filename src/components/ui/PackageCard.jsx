import { Link } from 'react-router-dom';
import { ArrowRight, Clock, MapPin, MessageCircle, Car, Sparkles } from '@lankova/icons';
import { createWhatsAppLink, whatsappMessages } from '../../lib/whatsapp';
import { getPackagePricing } from '../../data/packages';

const cardPhotos = new Set(
  Object.keys(import.meta.glob('/public/images/travel/cards/*-720.avif'))
    .map((path) => path.replace('/public', '').replace(/-720\.avif$/, ''))
);
const cardSizes = 'auto, (min-width: 1280px) 384px, (min-width: 1024px) calc((100vw - 128px) / 3), (min-width: 768px) calc((100vw - 80px) / 2), (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)';

export function PackageCard({ pkg, compact = false }) {
  const { transportPrice, halfBoardPrice } =
    pkg.transportPrice && pkg.halfBoardPrice
      ? { transportPrice: pkg.transportPrice, halfBoardPrice: pkg.halfBoardPrice }
      : getPackagePricing(pkg.days);

  const detailPath = `/packages/${pkg.slug}`;
  const inquiryUrl = createWhatsAppLink(
    whatsappMessages.packageInquiry(pkg.name, pkg.days, transportPrice, halfBoardPrice)
  );
  const image = (
    <img
      src={pkg.image}
      srcSet={pkg.image.startsWith('/images/travel/')
        ? [480, 800, 1200].map((width) => pkg.image.replace(/-\d+\.webp$/, `-${width}.webp`) + ` ${width}w`).join(', ')
        : undefined}
      sizes="(min-width: 1024px) 390px, (min-width: 640px) 46vw, 92vw"
      width={1200}
      height={800}
      decoding="async"
      alt={`${pkg.name} - Private Sri Lanka Tour Package with Lankova`}
      loading="lazy"
      className="zoom-image h-full w-full object-cover object-center"
    />
  );

  if (compact) {
    const photo = pkg.image.replace('/images/travel/', '/images/travel/cards/').replace(/-\d+\.webp$/, '');
    const srcSet = (format) => [360, 720, 1080].map((w) => `${photo}-${w}.${format} ${w}w`).join(', ');
    return (
      <article className="card-luxury zoom-card flex h-full flex-col overflow-hidden bg-white text-forest-950">
        <Link to={detailPath} className="block h-44 overflow-hidden bg-forest-950 sm:h-48">
          {cardPhotos.has(photo) ? (
            <picture className="block h-full">
              <source type="image/avif" srcSet={srcSet('avif')} sizes={cardSizes} />
              <img
                src={`${photo}-720.webp`}
                srcSet={srcSet('webp')}
                sizes={cardSizes}
                width={720}
                height={360}
                loading="lazy"
                decoding="async"
                alt={`${pkg.name} - Private Sri Lanka Tour Package with Lankova`}
                className="zoom-image h-full w-full object-cover object-center"
              />
            </picture>
          ) : image}
        </Link>
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <p className="text-xs font-bold text-gold-800">{pkg.days} days / {pkg.nights} nights</p>
          <h3 className="mt-1 font-serif text-2xl font-bold leading-tight">
            <Link to={detailPath}>{pkg.name}</Link>
          </h3>
          {pkg.route && <p className="mt-2 text-sm text-forest-700">{pkg.route}</p>}
          <dl className="mt-4 grid grid-cols-[1fr_auto] gap-x-3 gap-y-1 border-t border-forest-800/10 pt-3 text-sm">
            <dt>Transport only</dt><dd className="font-semibold">${transportPrice} / person</dd>
            <dt>Half board</dt><dd className="font-semibold">${halfBoardPrice} / person</dd>
          </dl>
          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4 text-sm font-bold">
            <Link to={detailPath} aria-label={`View itinerary for ${pkg.name}`}
              className="py-2 text-forest-900 underline underline-offset-4 hover:text-gold-800">
              View itinerary
            </Link>
            <a href={inquiryUrl} target="_blank" rel="noopener noreferrer"
              aria-label={`Inquire about ${pkg.name} on WhatsApp`}
              className="rounded-full bg-forest-900 px-4 py-2 text-white hover:bg-forest-800">
              Inquire
            </a>
          </div>
        </div>
      </article>
    );
  }

  return (
    <div className="group card-luxury zoom-card flex flex-col overflow-hidden rounded-2xl bg-white border border-forest-800/10 h-full justify-between">
      <div>
        {/* Image container */}
        <Link
          to={detailPath}
          className="relative h-52 sm:h-56 w-full overflow-hidden bg-forest-950 block"
        >
          {image}

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-black/25" />

          {/* Duration Badge */}
          <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-forest-950/85 backdrop-blur-sm px-3 py-1 text-xs font-semibold text-gold-300 border border-gold-400/30">
            <Clock size={12} />
            <span>
              {pkg.days} Days / {pkg.nights} Nights
            </span>
          </div>

          {/* Starting Price Pill on Top Right */}
          <div className="absolute top-3 right-3 rounded-full bg-gradient-to-r from-gold-500 to-gold-400 px-3 py-1 text-[11px] font-extrabold text-forest-950 shadow-sm">
            From ${transportPrice} / pp
          </div>

          {/* Suitable For Pill */}
          {pkg.suitableFor && (
            <div className="absolute bottom-3 left-3">
              <span className="inline-block rounded-md bg-white/90 backdrop-blur-sm px-2.5 py-0.5 text-[10px] font-bold text-forest-950 uppercase tracking-wider">
                {Array.isArray(pkg.suitableFor) ? pkg.suitableFor[0] : pkg.suitableFor}
              </span>
            </div>
          )}
        </Link>

        {/* Content */}
        <div className="p-5 sm:p-6 pb-0">
          <h3 className="font-serif text-xl font-bold text-forest-950 group-hover:text-forest-800 transition-colors">
            <Link to={detailPath}>{pkg.name}</Link>
          </h3>

          {/* Route path */}
          {pkg.route && (
            <div className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-forest-700 line-clamp-1">
              <MapPin size={13} className="text-gold-800 shrink-0" />
              <span>{pkg.route}</span>
            </div>
          )}

          <p className="mt-2.5 text-xs sm:text-sm text-forest-950/70 leading-relaxed line-clamp-2">
            {pkg.description}
          </p>

          {/* Dual Pricing Box: Transport vs Half Board */}
          <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-xl bg-ivory-100/90 p-2.5 border border-forest-800/10">
            {/* Transport Only */}
            <div className="rounded-lg bg-white p-2.5 border border-forest-800/8 flex flex-col justify-between">
              <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-forest-800">
                <Car size={11} className="text-gold-800 shrink-0" />
                <span>Transport Only</span>
              </div>
              <div className="mt-1 flex items-baseline gap-1">
                <span className="font-serif text-xl font-extrabold text-forest-950">
                  ${transportPrice}
                </span>
                <span className="text-[10px] font-medium text-forest-950/70">/ person</span>
              </div>
              <span className="text-[10px] text-forest-950/60 mt-0.5 block">
                Car &amp; Driver Only
              </span>
            </div>

            {/* Half Board (All-In-One: Transport + Hotel + Meals) */}
            <div className="relative rounded-lg bg-forest-950 p-2.5 border border-gold-400 text-white flex flex-col justify-between shadow-xs ring-1 ring-gold-400/30">
              <div className="flex items-center justify-between gap-1">
                <div className="flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-gold-300">
                  <Sparkles size={10} className="fill-gold-300 text-gold-300" />
                  <span>Half Board</span>
                </div>
                <span className="rounded bg-gold-400 text-forest-950 text-[9px] font-black px-1.5 py-0.2 uppercase tracking-tight">
                  Best Value
                </span>
              </div>
              <div className="mt-1 flex items-baseline gap-1">
                <span className="font-serif text-xl font-extrabold text-white">
                  ${halfBoardPrice}
                </span>
                <span className="text-[10px] font-medium text-ivory-100/70">/ person</span>
              </div>
              <span className="text-[10px] font-bold text-emerald-400 mt-0.5 block leading-tight">
                Hotel + Food + Transport!
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="p-5 sm:p-6 pt-4">
        <div className="pt-3.5 border-t border-forest-800/10 flex items-center justify-between gap-3">
          <Link
            to={detailPath}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-forest-900 group-hover:text-gold-800 transition-colors"
          >
            <span>View Itinerary<span className="sr-only"> for {pkg.name}</span></span>
            <ArrowRight size={14} className="stroke-[2.5]" />
          </Link>

          <a
            href={inquiryUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Inquire about ${pkg.name} on WhatsApp`}
            className="inline-flex items-center gap-1 rounded-full bg-forest-900/10 px-3.5 py-1.5 text-xs font-semibold text-forest-900 hover:bg-gold-400 hover:text-forest-950 transition-all"
          >
            <MessageCircle size={13} className="text-forest-800" />
            <span>Inquire</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default PackageCard;
