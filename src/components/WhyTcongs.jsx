import { Cpu, Layers, ShieldCheck, Target } from 'lucide-react';
import { whyTcongs } from '../data/content';
import { scrollToSection, useReveal } from '../hooks/useReveal';

const iconMap = {
  Target,
  Cpu,
  Layers,
  ShieldCheck,
};

export default function WhyTcongs() {
  const revealRef = useReveal();

  return (
    <section id="why-tcongs" className="section-padding bg-surface/70 border-y border-border/80">
      <div className="container-main">
        <div ref={revealRef} className="reveal grid gap-12 lg:grid-cols-12 lg:gap-16 lg:items-start">
          {/* Left Column Narrative */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="section-label">Why Choose Tcongs</p>
            <h2 className="section-title mt-3">
              A Partner Focused on Real Business Outcomes
            </h2>
            <p className="section-desc">
              We don&apos;t just write code — we deliver complete end-to-end digital solutions that help you launch fast, establish market authority, and scale your business sustainably.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3 rounded-xl border border-brand-200/80 bg-white p-4 shadow-soft">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-800 text-white font-bold">
                  8+
                </div>
                <div>
                  <p className="text-sm font-bold text-ink">Years of Industry Expertise</p>
                  <p className="text-xs text-slate-600">Web, Mobile, SaaS &amp; E-commerce Scale</p>
                </div>
              </div>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#contact');
                }}
                className="btn-primary inline-flex w-full sm:w-auto"
              >
                Schedule a Consultation
              </a>
            </div>
          </div>

          {/* Right Column 4 Value Proposition Cards */}
          <div className="lg:col-span-7 space-y-4">
            {whyTcongs.map((item, index) => {
              const Icon = iconMap[item.icon] || Target;
              return (
                <div
                  key={item.title}
                  className="group relative overflow-hidden rounded-2xl border border-border bg-white p-6 transition-all duration-300 hover:border-brand-300 hover:shadow-card"
                >
                  <div className="absolute left-0 top-0 h-full w-1.5 bg-brand-700 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                  <div className="flex gap-4 sm:gap-5 items-start">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-700 group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-brand-600">0{index + 1}</span>
                        <h3 className="text-lg font-bold text-ink sm:text-xl">{item.title}</h3>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
