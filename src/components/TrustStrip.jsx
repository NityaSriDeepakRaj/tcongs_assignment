import { trustItems } from '../data/content';

export default function TrustStrip() {
  return (
    <section className="border-y border-border bg-surface/80 backdrop-blur-sm" aria-label="Core service areas">
      <div className="container-main py-6">
        <p className="mb-4 text-center text-xs font-bold uppercase tracking-[0.2em] text-brand-700">
          Core Specialized Areas
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {trustItems.map((item, index) => (
            <span key={item} className="inline-flex items-center">
              <span className="rounded-full border border-border bg-white px-4 py-1.5 text-xs sm:text-sm font-semibold text-ink transition-all duration-200 hover:border-brand-300 hover:bg-brand-50/80 hover:text-brand-800 shadow-soft">
                {item}
              </span>
              {index < trustItems.length - 1 && (
                <span
                  className="mx-3 hidden h-1.5 w-1.5 rounded-full bg-brand-300 sm:inline-block"
                  aria-hidden="true"
                />
              )}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
