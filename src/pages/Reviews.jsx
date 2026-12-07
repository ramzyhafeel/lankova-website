import { Link } from 'react-router-dom';
import { Star, MessageCircle, ArrowRight, ExternalLink, ShieldCheck, PenSquare } from '@lankova/icons';
import { PageHero } from '../components/ui/PageHero';
import { ReviewCard, GoogleIcon } from '../components/ui/ReviewCard';
import { Reveal } from '../components/ui/Reveal';
import { reviews } from '../data/reviews';
import { site } from '../data/site';
import { createWhatsAppLink, whatsappMessages } from '../lib/whatsapp';

export function Reviews() {
  return (
    <div>
      <PageHero
        eyebrow="Traveler Feedback"
        title="Real Google Reviews & Guest Stories"
        subtitle="Read authentic, verified experiences from travelers around the world who explored Sri Lanka with Mr. Sumeth and the Lankova team."
        image="/hero/kandy-dalada-maligawa.jpg"
      />

      <section className="py-16 sm:py-24 bg-ivory-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Trust Rating Summary Banner with Direct Google Actions */}
          <div className="mb-14 rounded-3xl bg-white p-8 sm:p-10 border border-forest-800/10 shadow-sm max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-900/5 border border-forest-800/10 text-forest-900 text-xs font-semibold mb-3">
              <GoogleIcon className="w-4 h-4" />
              <span>Official Google Reviews</span>
              <span className="text-forest-400">&bull;</span>
              <span className="text-emerald-700 font-bold">100% 5-Star Rated</span>
            </div>

            <div className="flex justify-center items-center gap-1.5 text-gold-500 mb-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={26} fill="currentColor" strokeWidth={0} />
              ))}
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest-950">
              5.0 Star Guest Satisfaction
            </h2>

            <p className="mt-2 text-xs sm:text-sm text-forest-950/70 max-w-lg mx-auto leading-relaxed">
              Every private chauffeur, airport transfer, and custom island holiday is held to the highest standard of safety, punctuality, and warm Sri Lankan hospitality by Mr. Sumeth.
            </p>

            {/* Direct Google Action Buttons: See & Write Reviews */}
            <div className="mt-6 pt-6 border-t border-forest-800/10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <a
                href={site.googleWriteReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gold-500 hover:bg-gold-400 px-6 py-3 text-xs font-bold uppercase tracking-wider text-forest-950 transition-all shadow-sm active:scale-95"
              >
                <PenSquare size={15} />
                <span>Write a Review on Google</span>
                <ExternalLink size={12} />
              </a>

              <a
                href={site.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-forest-900 hover:bg-forest-800 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-all shadow-sm active:scale-95"
              >
                <GoogleIcon className="w-4 h-4" />
                <span>See All Reviews on Google</span>
                <ExternalLink size={12} />
              </a>

              {site.tripAdvisorUrl && (
                <a
                  href={site.tripAdvisorUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-forest-800/20 bg-white hover:bg-forest-50 px-5 py-3 text-xs font-semibold text-forest-900 transition-all shadow-2xs"
                >
                  <ShieldCheck size={15} className="text-forest-700" />
                  <span>TripAdvisor Profile</span>
                  <ExternalLink size={12} />
                </a>
              )}
            </div>
          </div>

          {/* Reviews Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {reviews.map((rev, i) => (
              <Reveal key={rev.id || i} delay={i * 80}>
                <ReviewCard review={rev} />
              </Reveal>
            ))}
          </div>

          {/* Invite Guests to Share Their Experience */}
          <div className="mt-14 rounded-3xl bg-forest-900/10 border border-forest-800/15 p-8 sm:p-10 max-w-4xl mx-auto text-center">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-forest-950 mb-2">
              Have You Traveled with Mr. Sumeth or Lankova?
            </h3>
            <p className="text-xs sm:text-sm text-forest-950/70 max-w-xl mx-auto leading-relaxed mb-6">
              Your feedback means the world to our team and helps fellow international travelers plan their unforgettable Sri Lanka adventure with confidence.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={site.googleWriteReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-forest-900 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-forest-800 transition-all shadow-sm"
              >
                <GoogleIcon className="w-4 h-4" />
                <span>Leave a Review on Google</span>
                <ExternalLink size={12} />
              </a>
              <a
                href={createWhatsAppLink(whatsappMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-600/30 bg-emerald-50 px-6 py-3 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 transition-all"
              >
                <MessageCircle size={15} className="text-emerald-600" />
                <span>Send Us Your Trip Photos</span>
              </a>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-14 rounded-3xl bg-forest-950 p-8 sm:p-12 text-center text-white shadow-xl">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-3">
              Ready to Experience Sri Lanka with Us?
            </h3>
            <p className="mx-auto max-w-xl text-xs sm:text-sm text-ivory-100/80 leading-relaxed mb-6">
              Connect with our team to start planning your personalized private holiday today.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/customize-tour"
                className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-forest-950 hover:bg-gold-400 transition-all shadow-md"
              >
                <span>Plan Your Custom Tour</span>
                <ArrowRight size={14} />
              </Link>
              <a
                href={createWhatsAppLink(whatsappMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-xs font-semibold text-white hover:bg-white/20 transition-all"
              >
                <MessageCircle size={16} className="text-emerald-400" />
                <span>Chat on WhatsApp</span>
              </a>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 rounded-full border border-gold-400/50 bg-forest-900/60 px-7 py-3.5 text-xs font-semibold text-gold-300 hover:bg-gold-500 hover:text-forest-950 transition-all"
              >
                <span>View Guest Photo Gallery</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Reviews;
