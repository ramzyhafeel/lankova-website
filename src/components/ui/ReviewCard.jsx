import { useState } from 'react';
import { Star, ExternalLink, CheckCircle2, Image as ImageIcon } from '@lankova/icons';

export function GoogleIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.27 21.4 7.35 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.16 0 9.97 0 12s.45 3.84 1.25 5.42l4.03-3.15z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.35 0 3.27 2.6 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
      />
    </svg>
  );
}

export function ReviewCard({ review }) {
  const [showPhotoModal, setShowPhotoModal] = useState(false);

  return (
    <>
      <div className="card-luxury flex flex-col justify-between rounded-2xl bg-white p-6 border border-forest-800/10 shadow-sm hover:shadow-md transition-all duration-300 relative group">
        <div>
          {/* Header: Google branding & verification badge */}
          <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-forest-800/10">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-xs border border-gray-100">
                <GoogleIcon className="w-4 h-4" />
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] font-bold text-forest-950 uppercase tracking-wider">
                  Google Review
                </span>
                <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-full border border-emerald-200/60">
                  <CheckCircle2 size={10} className="text-emerald-600" />
                  Verified
                </span>
              </div>
            </div>

            {/* Relative date & "New" tag */}
            <div className="flex items-center gap-1.5 text-[11px] text-forest-950/70">
              {review.date && <span>{review.date}</span>}
              {review.isNew && (
                <span className="rounded-full bg-gold-500/15 text-gold-800 border border-gold-400/30 px-1.5 py-0.2 text-[9.5px] font-bold uppercase tracking-wider">
                  New
                </span>
              )}
            </div>
          </div>

          {/* Reviewer Profile Row */}
          <div className="flex items-center gap-3.5 mb-3.5">
            {review.profileUrl ? (
              <a
                href={review.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 group/avatar relative"
                title={`View ${review.author}'s Google profile`}
              >
                {review.avatar ? (
                  <img
                    src={review.avatar}
                    width={48}
                    height={48}
                    loading="lazy"
                    decoding="async"
                    alt={review.author}
                    className="h-12 w-12 rounded-full object-cover border-2 border-gold-400/50 shadow-xs group-hover/avatar:ring-2 group-hover/avatar:ring-gold-400 transition-all"
                  />
                ) : (
                  <div className="h-12 w-12 rounded-full bg-forest-900 text-gold-300 flex items-center justify-center font-bold text-sm border-2 border-gold-400/50">
                    {review.initials || review.author?.charAt(0)}
                  </div>
                )}
              </a>
            ) : (
              <div className="shrink-0">
                {review.avatar ? (
                  <img
                    src={review.avatar}
                    width={48}
                    height={48}
                    loading="lazy"
                    decoding="async"
                    alt={review.author}
                    className="h-12 w-12 rounded-full object-cover border-2 border-gold-400/50 shadow-xs"
                  />
                ) : (
                  <div className="h-12 w-12 rounded-full bg-forest-900 text-gold-300 flex items-center justify-center font-bold text-sm border-2 border-gold-400/50">
                    {review.initials || review.author?.charAt(0)}
                  </div>
                )}
              </div>
            )}

            <div className="min-w-0 flex-1">
              {review.profileUrl ? (
                <a
                  href={review.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-serif text-sm font-bold text-forest-950 hover:text-gold-800 transition-colors inline-flex items-center gap-1 group/name"
                >
                  <span className="truncate">{review.author}</span>
                  <ExternalLink size={11} className="opacity-0 group-hover/name:opacity-100 transition-opacity text-gold-800 shrink-0" />
                </a>
              ) : (
                <h4 className="font-serif text-sm font-bold text-forest-950 truncate">
                  {review.author}
                </h4>
              )}

              {/* Reviewer Google badges & stats */}
              <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-forest-950/60 mt-0.5">
                {review.badge && (
                  <span className="font-semibold text-forest-800">
                    {review.badge}
                  </span>
                )}
                {review.badge && review.stats && <span>&bull;</span>}
                {review.stats && <span>{review.stats}</span>}
              </div>
            </div>
          </div>

          {/* 5 Stars Rating */}
          <div className="flex items-center gap-1 text-gold-500 mb-3">
            {[...Array(review.rating || 5)].map((_, i) => (
              <Star key={i} size={15} fill="currentColor" strokeWidth={0} />
            ))}
          </div>

          {/* Review body */}
          <div className="text-xs sm:text-sm text-forest-950/80 leading-relaxed font-sans whitespace-pre-line">
            "{review.text}"
          </div>

          {/* Optional Guest Photo shared with review */}
          {review.photo && (
            <div className="mt-4 pt-3 border-t border-forest-800/10">
              <button
                type="button"
                onClick={() => setShowPhotoModal(true)}
                className="w-full text-left group/photo relative overflow-hidden rounded-xl border border-forest-800/15 bg-forest-950/5 hover:border-gold-500/50 transition-all cursor-pointer"
              >
                <div className="relative h-32 w-full overflow-hidden bg-forest-900/10">
                  <img
                    src={review.photo}
                    loading="lazy"
                    decoding="async"
                    alt=""
                    className="h-full w-full object-cover object-center group-hover/photo:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent flex items-end p-2.5">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-white">
                      <ImageIcon size={12} className="text-gold-400" />
                      <span>{review.photoCaption || 'Photo shared by guest on Google'}</span>
                    </span>
                  </div>
                </div>
              </button>
            </div>
          )}
        </div>

        {/* Guest tour metadata & Google Maps Review link */}
        <div className="mt-5 pt-4 border-t border-forest-800/10 flex flex-wrap items-center justify-between gap-3">
          <div className="text-[11px] text-forest-950/60 font-medium">
            {review.country && <span>From {review.country}</span>}
            {review.tour && (
              <span className="block text-[10px] text-forest-800/70 mt-0.5">
                {review.tour}
              </span>
            )}
          </div>

          {review.reviewUrl && (
            <a
              href={review.reviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-forest-900/5 hover:bg-forest-900 hover:text-white px-3 py-1.5 text-[11px] font-semibold text-forest-900 transition-all shadow-2xs group/btn"
            >
              <GoogleIcon className="w-3.5 h-3.5" />
              <span>Read on Google</span>
              <ExternalLink size={10} className="opacity-70 group-hover/btn:opacity-100 transition-opacity" />
            </a>
          )}
        </div>
      </div>

      {/* Lightbox / Modal for review guest photo */}
      {showPhotoModal && review.photo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs animate-fadeIn"
          onClick={() => setShowPhotoModal(false)}
        >
          <div
            className="relative max-w-2xl w-full bg-forest-950 rounded-2xl overflow-hidden border border-gold-500/30 p-2 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={review.photo}
              alt={review.photoCaption || 'Guest photo on Google Review'}
              className="w-full max-h-[75vh] object-contain rounded-xl"
            />
            <div className="p-3 text-center text-xs text-ivory-100/90 flex items-center justify-between">
              <span className="font-serif font-bold text-gold-300">
                {review.photoCaption || 'Photo shared by guest on Google'}
              </span>
              <button
                type="button"
                onClick={() => setShowPhotoModal(false)}
                className="rounded-full bg-white/10 hover:bg-white/20 px-3 py-1 text-xs text-white transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ReviewCard;
