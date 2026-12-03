const TRIPADVISOR_URL =
  'https://www.tripadvisor.com/Attraction_Review-g297897-d34760321-Reviews-Lankova_Travel_Tours-Negombo_Western_Province.html';

export function TripAdvisorBadge({ uniq = '148', className = '' }) {
  const containerId = `TA_selfserveprop${uniq}`;
  const listId = `qVtSG3gEw${uniq === '148' ? '' : `_${uniq}`}`;
  const itemId = `ZCUxLiIKmRtG${uniq === '148' ? '' : `_${uniq}`}`;

  // Keep reviews available as a normal link without downloading a third-party
  // widget, injecting duplicate IDs, or replacing React-owned markup.

  return (
    <div className={`tripadvisor-card-wrapper ${className}`}>
      <div id={containerId} className="TA_selfserveprop">
        <ul id={listId} className="TA_links WkuOdje">
          <li id={itemId} className="r6Pp7gG">
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={TRIPADVISOR_URL}
              className="ta-ssp-fallback-card group"
              title="Read verified reviews of Lankova Travel & Tours on TripAdvisor"
            >
              <img
                src="/images/tripadvisor-lockup.svg"
                alt="TripAdvisor"
                width={120}
                height={26}
                loading="lazy"
                decoding="async"
                className="h-6 w-auto transition-transform duration-200 group-hover:scale-105"
              />
              <span className="mt-2 text-xs font-serif font-bold text-forest-950 tracking-wide line-clamp-1">
                Lankova Travel &amp; Tours
              </span>
              <div className="flex items-center gap-1 mt-1 text-emerald-600">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-500" />
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-500" />
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-500" />
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-500" />
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </div>
              <span className="mt-1 text-[10px] text-forest-950/70 font-medium group-hover:text-gold-600 transition-colors">
                Read Reviews &bull; Negombo, Sri Lanka
              </span>
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default TripAdvisorBadge;
