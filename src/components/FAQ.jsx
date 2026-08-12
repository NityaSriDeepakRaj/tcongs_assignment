import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { faqs } from '../data/content';
import { useReveal } from '../hooks/useReveal';

function FaqItem({ faq, isOpen, onToggle }) {
  const contentId = `faq-${faq.question.slice(0, 24).replace(/[^a-zA-Z0-9]/g, '-')}`;

  return (
    <div className="border-b border-border/80 last:border-b-0">
      <h3>
        <button
          type="button"
          id={`${contentId}-button`}
          aria-expanded={isOpen}
          aria-controls={contentId}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-brand-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-md"
        >
          <span className="text-base font-bold text-ink sm:text-[1.05rem] leading-snug">{faq.question}</span>
          <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-brand-700 transition-colors ${isOpen ? 'bg-brand-700 text-white border-brand-700' : 'bg-surface'}`}>
            {isOpen ? <Minus className="h-4 w-4" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
          </span>
        </button>
      </h3>
      <div
        id={contentId}
        role="region"
        aria-labelledby={`${contentId}-button`}
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100 pb-5' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p className="pr-6 text-sm leading-relaxed text-slate-600 sm:text-base">{faq.answer}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);
  const revealRef = useReveal();
  const listRef = useReveal();

  return (
    <section id="faq" className="section-padding bg-white">
      <div className="container-main">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div ref={revealRef} className="reveal lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <p className="section-label">Frequently Asked Questions</p>
            <h2 className="section-title mt-3">Questions? We&apos;ve Got Answers</h2>
            <p className="section-desc">
              Here are answers to common questions about working with Tcongs Infotech, our technology stack, project timelines, and post-launch support.
            </p>

            <div className="mt-8 rounded-xl border border-brand-100 bg-brand-50/70 p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-800">Have a specific question?</p>
              <p className="mt-1 text-sm text-slate-600">
                Reach out directly and our engineering team will assist you within one business day.
              </p>
              <a
                href="#contact"
                className="mt-3 inline-block text-xs font-bold text-brand-700 underline hover:text-brand-900"
              >
                Send us a message &rarr;
              </a>
            </div>
          </div>

          <div ref={listRef} className="reveal lg:col-span-7 rounded-2xl border border-border bg-white px-6 sm:px-8 shadow-card">
            {faqs.map((faq, index) => (
              <FaqItem
                key={faq.question}
                faq={faq}
                isOpen={openIndex === index}
                onToggle={() => setOpenIndex(openIndex === index ? -1 : index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
