import { Users, Briefcase, Wind, Check, ArrowRight } from '@lankova/icons';
import { createWhatsAppLink } from '../../lib/whatsapp';

export function VehicleCard({ vehicle, compact = false }) {
  const inquiryMessage = `Hello LANKOVA, I would like to inquire about booking the ${vehicle.name} for private transport in Sri Lanka.`;

  if (compact) {
    return (
      <article className="h-full overflow-hidden rounded-2xl border border-forest-800/10 bg-white text-forest-950">
        <img
          src={vehicle.previewImage || vehicle.image}
          alt={vehicle.name}
          width={720}
          height={432}
          loading="lazy"
          decoding="async"
          className="aspect-[5/3] w-full object-cover"
        />
        <div className="p-5">
          <h3 className="font-serif text-xl font-bold">{vehicle.name}</h3>
          {vehicle.model && <p className="text-xs font-medium text-gold-800">{vehicle.model}</p>}
          <p className="my-3 border-y border-forest-800/10 py-2.5 text-xs font-semibold">
            {vehicle.passengers} guests · {vehicle.luggage} · Full A/C
          </p>
          {vehicle.features?.length > 0 && (
            <ul className="list-disc space-y-1 pl-4 text-xs text-forest-950/80 marker:text-forest-700">
              {vehicle.features.slice(0, 3).map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
          )}
          <a
            href={createWhatsAppLink(inquiryMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 block rounded-full bg-forest-950 px-3 py-3 text-center text-xs font-bold text-white hover:bg-forest-800"
          >
            Book This Vehicle
          </a>
        </div>
      </article>
    );
  }

  return (
    <div className="card-luxury overflow-hidden rounded-2xl bg-white border border-forest-800/10 flex flex-col justify-between">
      <div>
        {/* Vehicle Image */}
        <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-forest-950">
          <img
            src={vehicle.image}
            alt={`${vehicle.name} - Private driver vehicle hire in Sri Lanka`}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105"
          />
          <div className="absolute top-3 right-3 rounded-full bg-forest-950/80 backdrop-blur-sm px-3 py-1 text-[11px] font-semibold text-gold-300 border border-gold-400/20">
            {vehicle.suitable}
          </div>
        </div>

        {/* Details */}
        <div className="p-5">
          <h3 className="font-serif text-xl font-bold text-forest-950">{vehicle.name}</h3>
          {vehicle.model && (
            <p className="text-xs text-gold-800 font-medium mt-0.5">{vehicle.model}</p>
          )}

          {/* Specs grid */}
          <div className="mt-4 grid grid-cols-3 gap-2 py-3 border-y border-forest-800/10 text-center text-xs text-forest-950/80">
            <div className="flex flex-col items-center">
              <Users size={16} className="text-gold-800 mb-1" />
              <span className="font-bold text-forest-950">{vehicle.passengers}</span>
              <span className="text-[10px] text-forest-950/60">Guests</span>
            </div>
            <div className="flex flex-col items-center border-x border-forest-800/10">
              <Briefcase size={16} className="text-gold-800 mb-1" />
              <span className="font-bold text-forest-950">{vehicle.luggage}</span>
              <span className="text-[10px] text-forest-950/60">Bags</span>
            </div>
            <div className="flex flex-col items-center">
              <Wind size={16} className="text-gold-800 mb-1" />
              <span className="font-bold text-forest-950">Full A/C</span>
              <span className="text-[10px] text-forest-950/60">Climate</span>
            </div>
          </div>

          {/* Features list */}
          {vehicle.features && (
            <ul className="mt-4 space-y-1.5 text-xs text-forest-950/75">
              {vehicle.features.slice(0, 3).map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-600 shrink-0 stroke-[2.5]" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Booking Action */}
      <div className="p-5 pt-0">
        <a
          href={createWhatsAppLink(inquiryMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-forest-950 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-gold-500 hover:text-forest-950 active:scale-98"
        >
          <span>Book This Vehicle</span>
          <ArrowRight size={13} />
        </a>
      </div>
    </div>
  );
}

export default VehicleCard;
