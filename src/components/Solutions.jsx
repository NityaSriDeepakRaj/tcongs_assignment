import { useState } from 'react';
import { ArrowRight, CheckCircle, Cpu, Globe, ShoppingCart, TrendingUp } from 'lucide-react';
import { capabilities } from '../data/content';
import { scrollToSection, useReveal } from '../hooks/useReveal';

const iconMap = {
  web: Globe,
  mobile: Cpu,
  ecommerce: ShoppingCart,
  marketing: TrendingUp,
};

export default function Solutions() {
  const [activeId, setActiveId] = useState(capabilities[0].id);
  const revealRef = useReveal();
  const contentRef = useReveal();
  const active = capabilities.find((c) => c.id === activeId) ?? capabilities[0];
  const activeIndex = capabilities.findIndex((c) => c.id === activeId);
  const ActiveIcon = iconMap[active.id] || Globe;

  return (
    <section id="solutions" className="section-padding bg-white">
      <div className="container-main">
        <div ref={revealRef} className="reveal max-w-3xl">
          <p className="section-label">Capabilities &amp; Solutions</p>
          <h2 className="section-title mt-3">Digital Solutions Built for Scalable Business Impact</h2>
          <p className="section-desc">
            Whether launching a new corporate web portal, building a cross-platform mobile application, scaling an e-commerce marketplace, or running search growth campaigns — explore our core capabilities.
          </p>
        </div>

        <div ref={contentRef} className="reveal mt-10 lg:mt-12">
          {/* Interactive Tab Switcher */}
          <div
            className="flex gap-2 overflow-x-auto pb-2 scrollbar-none sm:flex-wrap sm:gap-3"
            role="tablist"
            aria-label="Solution capabilities"
          >
            {capabilities.map((item) => {
              const TabIcon = iconMap[item.id] || Globe;
              const isSelected = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`tab-${item.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${item.id}`}
                  onClick={() => setActiveId(item.id)}
                  className={`inline-flex items-center gap-2 shrink-0 rounded-xl px-4 py-3 text-xs sm:text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                    isSelected
                      ? 'bg-brand-800 text-white shadow-soft scale-[1.02]'
                      : 'border border-border bg-surface text-slate-700 hover:border-brand-300 hover:bg-white hover:text-brand-800'
                  }`}
                >
                  <TabIcon className={`h-4 w-4 ${isSelected ? 'text-white' : 'text-brand-600'}`} aria-hidden="true" />
                  {item.title}
                </button>
              );
            })}
          </div>

          {/* Tab Panel Content */}
          <div
            id={`panel-${active.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${active.id}`}
            className="mt-6 overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-surface to-white p-6 sm:p-8 lg:p-10 shadow-card"
          >
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-100 text-brand-800 font-bold">
                    <ActiveIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-700">
                      Capability 0{activeIndex + 1}
                    </span>
                    <h3 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">{active.title}</h3>
                  </div>
                </div>

                <p className="mt-2 text-sm font-semibold text-brand-800">{active.subtitle}</p>
                <p className="mt-4 text-base leading-relaxed text-slate-600">{active.description}</p>

                {/* Key Bullet Highlights */}
                <div className="mt-6 space-y-2.5">
                  {active.highlights.map((highlight) => (
                    <div key={highlight} className="flex items-center gap-2.5 text-sm font-medium text-ink">
                      <CheckCircle className="h-4 w-4 text-brand-600 shrink-0" aria-hidden="true" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('#contact');
                    }}
                    className="btn-primary"
                  >
                    Discuss This Capability
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <span className="text-xs font-semibold text-slate-500 bg-white border border-border rounded-lg px-3 py-2">
                    Tech: {active.capability}
                  </span>
                </div>
              </div>

              {/* Right Capability Overview Card */}
              <div className="lg:col-span-5">
                <div className="rounded-xl border border-border bg-white p-6 shadow-soft space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">All Capabilities Overview</h4>
                  <div className="space-y-2">
                    {capabilities.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveId(item.id)}
                        className={`flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                          activeId === item.id
                            ? 'bg-brand-50 text-brand-800 border border-brand-200'
                            : 'text-slate-600 hover:bg-surface'
                        }`}
                      >
                        <span>0{idx + 1}. {item.title}</span>
                        {activeId === item.id && <span className="h-2 w-2 rounded-full bg-brand-600" />}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
