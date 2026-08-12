import { useState } from 'react';
import { CheckCircle, Mail, MapPin, Phone, Send } from 'lucide-react';
import { contactInfo } from '../data/content';
import { useReveal } from '../hooks/useReveal';

export default function CTA() {
  const revealRef = useReveal();
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="section-padding bg-surface/50">
      <div className="container-main">
        <div
          ref={revealRef}
          className="reveal overflow-hidden rounded-3xl border border-brand-800 bg-gradient-to-br from-brand-950 via-brand-900 to-brand-950 text-white shadow-elevated"
        >
          <div className="relative grid gap-10 p-8 sm:p-12 lg:grid-cols-12 lg:gap-16 lg:p-16">
            {/* Background Ambient Glows */}
            <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-600/20 blur-3xl" aria-hidden="true" />
            <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-brand-500/15 blur-3xl" aria-hidden="true" />

            {/* Left Contact Overview */}
            <div className="relative lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-300">Start Your Project</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.5rem] leading-tight text-white">
                Let&apos;s Build Something That Matters
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-brand-100/90">
                Have a new project, mobile app idea, website redesign, or business growth goal? Let&apos;s discuss how Tcongs Infotech can help build your digital success.
              </p>

              <ul className="mt-8 space-y-3.5 text-sm font-medium text-brand-100">
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-brand-300 shrink-0" aria-hidden="true" />
                  <span>You&apos;ll hear back within one business day</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-brand-300 shrink-0" aria-hidden="true" />
                  <span>We&apos;ll analyze your goals and technical requirements</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-brand-300 shrink-0" aria-hidden="true" />
                  <span>Receive a transparent proposal with scope &amp; pricing</span>
                </li>
              </ul>

              <div className="mt-10 space-y-3.5 border-t border-brand-800/80 pt-8 text-sm text-brand-100">
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="flex items-center gap-3 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300 rounded-md"
                >
                  <Mail className="h-4 w-4 shrink-0 text-brand-300" aria-hidden="true" />
                  <span>{contactInfo.email}</span>
                </a>
                <a
                  href={`tel:${contactInfo.phone.replace(/\s/g, '')}`}
                  className="flex items-center gap-3 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300 rounded-md"
                >
                  <Phone className="h-4 w-4 shrink-0 text-brand-300" aria-hidden="true" />
                  <span>{contactInfo.phone}</span>
                </a>
                <a
                  href={`tel:${contactInfo.landline.replace(/[^\d+]/g, '')}`}
                  className="flex items-center gap-3 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300 rounded-md"
                >
                  <Phone className="h-4 w-4 shrink-0 text-brand-300" aria-hidden="true" />
                  <span>{contactInfo.landline} (Landline)</span>
                </a>
                <p className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" aria-hidden="true" />
                  <span>{contactInfo.location}</span>
                </p>
              </div>
            </div>

            {/* Right Contact Form */}
            <div className="relative lg:col-span-6">
              {submitted ? (
                <div className="flex h-full flex-col justify-center items-center rounded-2xl border border-brand-700/60 bg-brand-900/80 p-8 text-center backdrop-blur-md">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                    <CheckCircle className="h-8 w-8" />
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-white">Thank You!</h3>
                  <p className="mt-2 text-sm text-brand-200">
                    Your project inquiry has been prepared. If your email client did not launch automatically, send your requirements directly to{' '}
                    <a href={`mailto:${contactInfo.email}`} className="font-bold underline text-white">
                      {contactInfo.email}
                    </a>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 rounded-lg bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form
                  className="rounded-2xl border border-brand-700/60 bg-white/5 p-6 backdrop-blur-md sm:p-8 space-y-4"
                  onSubmit={(e) => {
                    e.preventDefault();
                    const form = e.target;
                    const name = form.name.value.trim();
                    const email = form.email.value.trim();
                    const message = form.message.value.trim();
                    const subject = encodeURIComponent(`Project Inquiry from ${name}`);
                    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nProject Details:\n${message}`);
                    window.location.href = `mailto:${contactInfo.email}?subject=${subject}&body=${body}`;
                    setSubmitted(true);
                  }}
                >
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-brand-200">
                      Full Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      className="w-full rounded-xl border border-brand-700/80 bg-brand-950/60 px-4 py-3 text-sm text-white placeholder:text-brand-300/50 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/30 transition-colors"
                      placeholder="e.g. John Doe"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-brand-200">
                      Work Email *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      className="w-full rounded-xl border border-brand-700/80 bg-brand-950/60 px-4 py-3 text-sm text-white placeholder:text-brand-300/50 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/30 transition-colors"
                      placeholder="you@company.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-brand-200">
                      Project Scope or Requirements *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      className="w-full resize-none rounded-xl border border-brand-700/80 bg-brand-950/60 px-4 py-3 text-sm text-white placeholder:text-brand-300/50 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/30 transition-colors"
                      placeholder="Tell us about your project, timeline, or business goals..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-primary mt-4 w-full bg-white text-brand-950 hover:bg-brand-50 hover:text-brand-900 font-bold py-3.5 shadow-card"
                  >
                    Start a Conversation
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <p className="mt-3 text-center text-xs text-brand-300">
                    Prefer direct email? Contact us at{' '}
                    <a href={`mailto:${contactInfo.email}`} className="font-semibold underline hover:text-white">
                      {contactInfo.email}
                    </a>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
