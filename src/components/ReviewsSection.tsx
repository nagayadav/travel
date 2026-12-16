import { MessageSquareQuote, ShieldCheck } from "lucide-react";
import { REVIEW_PLACEHOLDERS } from "@/config/site";

export function ReviewsSection() {
  return (
    <section
      aria-labelledby="reviews-heading"
      className="py-16 sm:py-20 bg-white border-t border-slate-200/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-amber-600">
              Customer Reviews
            </span>
            <h2
              id="reviews-heading"
              className="font-sans text-3xl font-extrabold tracking-tight text-navy"
            >
              Genuine Passenger Feedback
            </h2>
            <p className="text-sm sm:text-base text-slate-muted">
              Only verified feedback from completed Dasari Travels rides is
              published here. Placeholder slots below await owner-verified
              customer reviews.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-xl bg-surface border border-slate-200 px-3.5 py-2 text-xs font-semibold text-navy">
            <ShieldCheck className="h-4 w-4 text-amber-600" aria-hidden="true" />
            Zero fabricated reviews
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEW_PLACEHOLDERS.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-dashed border-slate-300 bg-surface/70 p-6 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <MessageSquareQuote
                    className="h-5 w-5 text-amber-600"
                    aria-hidden="true"
                  />
                  <span className="rounded-full bg-white border border-slate-200 px-2.5 py-0.5 text-[11px] font-semibold text-slate-500">
                    Placeholder
                  </span>
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-navy/80">
                  {item.tag}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  &ldquo;{item.message}&rdquo;
                </p>
              </div>
              <p className="text-xs font-semibold text-slate-500 pt-3 border-t border-slate-200/80">
                — {item.author}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
