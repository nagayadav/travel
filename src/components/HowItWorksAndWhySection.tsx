import { ShieldCheck, Sparkles, UserCheck, CalendarCheck2 } from "lucide-react";
import { HOW_IT_WORKS, WHY_CHOOSE_US } from "@/config/site";

const WHY_ICONS = [Sparkles, ShieldCheck, UserCheck, CalendarCheck2];

export function HowItWorksAndWhySection() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Why Choose Us */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-3">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-amber-600">
              Why Choose Us
            </span>
            <h2 className="font-sans text-3xl font-extrabold tracking-tight text-navy">
              Built on Comfort, Clarity &amp; Reliability
            </h2>
            <p className="text-sm text-slate-muted leading-relaxed">
              We focus on clean vehicles, courteous chauffeurs, and honest
              communication from your first enquiry to drop-off.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {WHY_CHOOSE_US.map((item, idx) => {
              const Icon = WHY_ICONS[idx % WHY_ICONS.length];
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-surface border border-slate-200/80 p-5 space-y-2.5"
                >
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gold/20 text-navy">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="font-sans text-base font-bold text-navy">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-muted leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Three-step How It Works */}
        <div className="rounded-2xl bg-navy text-white p-6 sm:p-10 shadow-xl">
          <div className="max-w-xl mb-8 space-y-2">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-gold">
              How It Works
            </span>
            <h2 className="font-sans text-2xl sm:text-3xl font-extrabold">
              Three Simple Steps to Request Your Ride
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOW_IT_WORKS.map((item, index) => (
              <div
                key={item.step}
                className="relative rounded-2xl bg-white/5 border border-white/10 p-6 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-sans text-2xl font-extrabold text-gold">
                    {item.step}
                  </span>
                  {index < HOW_IT_WORKS.length - 1 ? (
                    <span className="hidden md:inline-block text-xs text-white/40 font-mono">
                      NEXT →
                    </span>
                  ) : null}
                </div>
                <h3 className="font-sans text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
