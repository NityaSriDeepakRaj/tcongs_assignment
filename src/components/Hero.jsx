import { ArrowRight, Code, Cpu, Globe, Layers, ShieldCheck, Smartphone, TrendingUp } from 'lucide-react';
import { scrollToSection } from '../hooks/useReveal';

function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[500px] lg:max-w-[540px]" aria-hidden="true">
      {/* Background Glow & Ambient Elements */}
      <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-brand-600/15 via-brand-400/10 to-transparent blur-2xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-brand-500/10 blur-3xl" />

      {/* Main Dashboard Visual Container */}
      <div className="relative rounded-2xl border border-border/80 bg-white/90 p-5 sm:p-6 shadow-card backdrop-blur-md">
        {/* Mockup Header Bar */}
        <div className="mb-4 flex items-center justify-between border-b border-border/60 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-red-400/80" />
            <span className="h-3 w-3 rounded-full bg-amber-400/80" />
            <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
            <span className="ml-2 text-xs font-mono font-medium text-ink-subtle">tcongs-digital-ecosystem.v2026</span>
          </div>
          <div className="flex items-center gap-1.5 rounded-md bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            System Live
          </div>
        </div>

        {/* Dashboard Content Overview Grid */}
        <div className="space-y-4">
          {/* Top Status Metrics */}
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-border/80 bg-surface/80 p-3">
              <p className="text-[11px] font-medium text-ink-subtle">Core Stack</p>
              <p className="mt-1 text-sm font-semibold text-brand-800">React + Node</p>
              <div className="mt-1.5 h-1 w-full rounded-full bg-brand-100 overflow-hidden">
                <div className="h-full w-4/5 rounded-full bg-brand-600" />
              </div>
            </div>

            <div className="rounded-xl border border-border/80 bg-surface/80 p-3">
              <p className="text-[11px] font-medium text-ink-subtle">Architecture</p>
              <p className="mt-1 text-sm font-semibold text-brand-800">Cloud Scalable</p>
              <div className="mt-1.5 h-1 w-full rounded-full bg-brand-100 overflow-hidden">
                <div className="h-full w-full rounded-full bg-brand-600" />
              </div>
            </div>

            <div className="rounded-xl border border-border/80 bg-surface/80 p-3">
              <p className="text-[11px] font-medium text-ink-subtle">Optimization</p>
              <p className="mt-1 text-sm font-semibold text-brand-800">SEO &amp; GEO</p>
              <div className="mt-1.5 h-1 w-full rounded-full bg-brand-100 overflow-hidden">
                <div className="h-full w-9/10 rounded-full bg-brand-600" />
              </div>
            </div>
          </div>

          {/* Interactive Graphic / Chart Simulation */}
          <div className="rounded-xl border border-brand-100 bg-gradient-to-b from-brand-50/50 to-white p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-ink">Digital Solutions Pipeline</span>
              <span className="text-[11px] font-mono text-brand-700 font-medium">End-to-End Delivery</span>
            </div>

            {/* SVG Visual Graph Curve */}
            <div className="mt-3 relative h-24 w-full">
              <svg className="h-full w-full overflow-visible" viewBox="0 0 300 80" fill="none">
                <defs>
                  <linearGradient id="curveGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563eb" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#2563eb" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 65 Q 60 50, 110 35 T 210 25 T 300 10 L 300 80 L 0 80 Z"
                  fill="url(#curveGradient)"
                />
                <path
                  d="M0 65 Q 60 50, 110 35 T 210 25 T 300 10"
                  stroke="#2563eb"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                {/* Glowing Nodes */}
                <circle cx="110" cy="35" r="4" fill="#1d4ed8" className="animate-ping opacity-75" />
                <circle cx="110" cy="35" r="4" fill="#2563eb" />
                <circle cx="210" cy="25" r="4" fill="#2563eb" />
                <circle cx="300" cy="10" r="5" fill="#1e40af" />
              </svg>
            </div>
          </div>

          {/* Capability Pills Strip inside Visual */}
          <div className="grid grid-cols-2 gap-2 text-xs font-medium text-ink-muted">
            <div className="flex items-center gap-2 rounded-lg border border-border bg-white px-3 py-2 shadow-soft">
              <Globe className="h-4 w-4 text-brand-600 shrink-0" />
              <span>Web &amp; SaaS Platforms</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-border bg-white px-3 py-2 shadow-soft">
              <Smartphone className="h-4 w-4 text-brand-600 shrink-0" />
              <span>iOS &amp; Flutter Apps</span>
            </div>
          </div>
        </div>

        {/* Floating Badges */}
        <div className="hero-float absolute -top-4 -right-4 flex items-center gap-2 rounded-xl border border-brand-200 bg-white px-3.5 py-2 shadow-card">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-700 text-white">
            <Cpu className="h-4 w-4" />
          </div>
          <div>
            <p className="text-[11px] font-semibold text-ink">Custom Software</p>
            <p className="text-[10px] text-ink-subtle">Enterprise &amp; APIs</p>
          </div>
        </div>

        <div className="hero-float-delay absolute -bottom-4 -left-4 flex items-center gap-2 rounded-xl border border-brand-200 bg-white px-3.5 py-2 shadow-card">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-100 text-brand-800">
            <TrendingUp className="h-4 w-4" />
          </div>
          <div>
            <p className="text-[11px] font-semibold text-ink">E-Commerce &amp; GEO</p>
            <p className="text-[10px] text-ink-subtle">Growth Optimized</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-[84px] pb-16 sm:pb-20 lg:pb-24">
      {/* Dynamic Background Mesh */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-50/70 via-white to-white" />
      <div className="absolute -right-24 top-12 -z-10 h-[420px] w-[420px] rounded-full bg-brand-200/30 blur-3xl" />
      <div className="absolute -left-20 bottom-10 -z-10 h-[360px] w-[360px] rounded-full bg-brand-100/40 blur-3xl" />

      <div className="container-main">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Text Content */}
          <div className="lg:col-span-7">
            <div className="fade-up mb-5 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-1.5 text-xs font-semibold text-brand-800 shadow-soft">
              <span className="h-2 w-2 rounded-full bg-brand-600 animate-pulse" aria-hidden="true" />
              Serving Clients Across India, USA, Canada &amp; Dubai
            </div>

            <h1 className="fade-up fade-up-delay-1 text-3xl font-extrabold leading-[1.12] tracking-tight text-ink sm:text-4xl lg:text-[3.25rem]">
              Building Digital Solutions That Move Businesses Forward
            </h1>

            <p className="fade-up fade-up-delay-2 mt-5 max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg">
              Tcongs Infotech helps brands grow with web development, custom software, mobile apps, e-commerce marketplace scaling, and digital marketing — from strategic discovery to high-performance launch.
            </p>

            <div className="fade-up fade-up-delay-3 mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#contact');
                }}
                className="btn-primary"
              >
                Let&apos;s Work Together
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#services');
                }}
                className="btn-secondary"
              >
                Explore Our Services
              </a>
            </div>

            {/* Quick Proof Pills */}
            <div className="fade-up fade-up-delay-3 mt-10 grid grid-cols-3 gap-4 border-t border-border/80 pt-6">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-ink-subtle">Experience</p>
                <p className="mt-1 text-sm sm:text-base font-bold text-ink">8+ Years Expertise</p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-ink-subtle">HQ Location</p>
                <p className="mt-1 text-sm sm:text-base font-bold text-ink">Mumbai, India</p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-ink-subtle">Coverage</p>
                <p className="mt-1 text-sm sm:text-base font-bold text-ink">Global Reach</p>
              </div>
            </div>
          </div>

          {/* Right Hero Graphic Mockup */}
          <div className="fade-up fade-up-delay-2 lg:col-span-5 lg:justify-self-end w-full">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
