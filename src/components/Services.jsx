import {
  ArrowUpRight,
  Code2,
  Globe,
  Palette,
  Rocket,
  ShoppingCart,
  TrendingUp,
} from 'lucide-react';
import { services } from '../data/content';
import { scrollToSection, useReveal } from '../hooks/useReveal';

const iconMap = {
  Globe,
  Code2,
  ShoppingCart,
  TrendingUp,
  Palette,
  Rocket,
};

export default function Services() {
  const revealRef = useReveal();

  return (
    <section id="services" className="section-padding bg-white">
      <div className="container-main">
        <div ref={revealRef} className="reveal max-w-3xl">
          <p className="section-label">Solutions Built Around Your Business</p>
          <h2 className="section-title mt-3">Tailored Engineering &amp; Growth Services</h2>
          <p className="section-desc">
            Scalable digital solutions for modern businesses — spanning web development, custom software engineering, e-commerce marketplace scaling, and performance marketing.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <article
                key={service.number}
                className="group card-base flex flex-col justify-between p-6 sm:p-7 hover:-translate-y-1 hover:border-brand-300 hover:shadow-elevated transition-all duration-300"
                style={{ transitionDelay: `${index * 40}ms` }}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold tracking-widest text-brand-700 bg-brand-50 px-2.5 py-1 rounded-md">
                      {service.number}
                    </span>
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition-transform duration-300 group-hover:scale-110 group-hover:bg-brand-600 group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-ink group-hover:text-brand-900 transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-brand-700">{service.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{service.description}</p>
                </div>

                <div className="mt-6 pt-5 border-t border-border/70">
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-surface px-2 py-1 text-[11px] font-medium text-slate-600 border border-border/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('#contact');
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-700 transition-colors hover:text-brand-900 group-hover:translate-x-1 duration-200"
                  >
                    Discuss your project
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
