import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { aboutStrengths } from '../data/content';
import { scrollToSection, useReveal } from '../hooks/useReveal';

function AboutVisual() {
  const techStack = [
    'React.js',
    'Node.js',
    'Laravel',
    'Flutter',
    'Shopify',
    'WordPress',
    'Figma UI/UX',
    'AWS Cloud',
    'GEO & SEO',
  ];

  return (
    <div className="relative aspect-square sm:aspect-[4/3] lg:aspect-[4/5] w-full max-w-md mx-auto overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-brand-50/80 via-white to-surface p-6 shadow-card" aria-hidden="true">
      <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-brand-200/30 blur-2xl" />

      <div className="relative h-full flex flex-col justify-between rounded-xl border border-border/80 bg-white/90 p-6 shadow-soft backdrop-blur-sm">
        <div>
          <div className="flex items-center justify-between border-b border-border/60 pb-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-800 font-bold text-white text-lg">
                T
              </span>
              <div>
                <p className="text-sm font-bold text-ink">Tcongs Infotech</p>
                <p className="text-xs text-brand-700 font-medium">Digital Solutions Agency</p>
              </div>
            </div>
            <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
              Active Agency
            </span>
          </div>

          <div className="mt-6 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Proven Tech Stack</p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg bg-surface border border-border px-2.5 py-1 text-xs font-semibold text-ink-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-brand-200 bg-brand-50/80 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-brand-800">Global Client Footprint</p>
              <p className="text-[11px] text-brand-700">India • USA • Canada • Dubai</p>
            </div>
            <span className="text-xs font-mono font-bold text-brand-800 bg-white px-2.5 py-1 rounded-md border border-brand-200">
              HQ: Mumbai
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function About() {
  const revealRef = useReveal();

  return (
    <section id="about" className="section-padding bg-surface/50">
      <div className="container-main">
        <div ref={revealRef} className="reveal grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <AboutVisual />
          </div>

          <div className="lg:col-span-7">
            <p className="section-label">About Us</p>
            <h2 className="section-title mt-3">Empowering Brands with Modern Digital Engineering</h2>
            
            <p className="mt-5 text-base leading-relaxed text-slate-700 sm:text-lg font-medium">
              Tcongs Infotech is a digital solutions and web development agency focused on delivering high-performing, scalable, and user-centric web applications, mobile platforms, and growth marketing.
            </p>

            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Headquartered in Mumbai, India, we partner with businesses locally and internationally — across the USA, Canada, Dubai, and beyond. We combine 8+ years of technical expertise with direct communication to build software and digital platforms that drive measurable business outcomes.
            </p>

            <ul className="mt-6 space-y-3">
              {aboutStrengths.map((strength) => (
                <li key={strength} className="flex items-start gap-3 text-sm font-semibold text-ink">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
                  <span>{strength}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#contact');
                }}
                className="btn-primary"
              >
                Start Your Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
