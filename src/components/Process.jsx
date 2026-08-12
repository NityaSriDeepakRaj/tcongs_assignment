import { processSteps } from '../data/content';
import { useReveal } from '../hooks/useReveal';

export default function Process() {
  const revealRef = useReveal();
  const timelineRef = useReveal();

  return (
    <section id="process" className="section-padding bg-ink text-white">
      <div className="container-main">
        <div ref={revealRef} className="reveal max-w-3xl">
          <p className="section-label text-brand-300">Our Methodology</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.5rem] lg:leading-[1.15]">
            From Idea to High-Performing Launch
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            At Tcongs Infotech, we follow a proven 6-step engineering process to transform your vision into scalable, result-driven digital products.
          </p>
        </div>

        <div ref={timelineRef} className="reveal mt-12 lg:mt-16">
          {/* Desktop Horizontal Connected Step Grid */}
          <div className="hidden xl:block">
            <div className="relative">
              {/* Connecting Line */}
              <div className="absolute left-[6%] right-[6%] top-8 h-0.5 bg-slate-800" aria-hidden="true" />
              <div className="grid grid-cols-6 gap-4">
                {processSteps.map((step) => (
                  <div key={step.number} className="group relative pt-2 text-center">
                    <div className="relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-brand-500 bg-ink text-base font-bold text-brand-300 transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-600 group-hover:text-white group-hover:border-white shadow-soft">
                      {step.number}
                    </div>
                    <h3 className="mt-5 text-base font-bold text-white group-hover:text-brand-300 transition-colors">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-brand-400">{step.subtitle}</p>
                    <p className="mt-3 text-xs leading-relaxed text-slate-400">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Medium Screen 3x2 Grid */}
          <div className="hidden lg:grid xl:hidden lg:grid-cols-3 lg:gap-6">
            {processSteps.map((step) => (
              <div key={step.number} className="group relative rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition-all duration-300 hover:border-brand-500 hover:bg-slate-900">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-brand-500 bg-ink text-sm font-bold text-brand-300 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                    {step.number}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">{step.title}</h3>
                    <p className="text-xs font-semibold text-brand-400">{step.subtitle}</p>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{step.description}</p>
              </div>
            ))}
          </div>

          {/* Mobile Vertical Timeline */}
          <div className="lg:hidden">
            <div className="relative space-y-0">
              {processSteps.map((step, index) => (
                <div key={step.number} className="relative flex gap-4 pb-8 last:pb-0">
                  {index < processSteps.length - 1 && (
                    <div className="absolute left-[19px] top-10 h-[calc(100%-1rem)] w-0.5 bg-slate-800" aria-hidden="true" />
                  )}
                  <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-brand-500 bg-ink text-xs font-bold text-brand-300">
                    {step.number}
                  </div>
                  <div className="pt-0.5">
                    <h3 className="text-base font-bold text-white">{step.title}</h3>
                    <p className="text-xs font-semibold text-brand-400">{step.subtitle}</p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
