import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const faqs = [
  {
    q: 'How long does it take to build a website?',
    a: 'It depends on the complexity of the project. A Starter website typically takes 5–7 business days, a Business website 7–10 days, and a Premium project 10–14 days. We always provide a clear timeline before starting and keep you updated throughout.',
  },
  {
    q: 'Do I need to provide any content or images?',
    a: 'Ideally yes — your own content and brand photos make the website more authentic. However, if you don\'t have them, we can help you with professional stock photography and write compelling copy for you as part of our service.',
  },
  {
    q: 'Will my website be mobile-friendly?',
    a: 'Absolutely! Every website we build is mobile-first and fully responsive. We test across all major devices and screen sizes — from smartphones to tablets to desktops — to ensure a perfect experience everywhere.',
  },
  {
    q: 'Can you help with domain and hosting?',
    a: 'Yes! We guide you through purchasing a domain and setting up reliable, fast hosting. We recommend trusted providers and handle the technical setup for you. Hosting costs are separate and typically range from ₹3,000–₹8,000 per year.',
  },
  {
    q: 'Will I be able to update the website myself?',
    a: 'Yes! For websites with a CMS (Content Management System), we provide full training so you can easily update text, images, and content yourself. We also offer ongoing maintenance packages if you prefer us to handle updates.',
  },
  {
    q: 'Do you offer SEO services?',
    a: 'All our websites include basic on-page SEO (meta tags, structured data, fast loading). Our Business and Premium plans include advanced SEO optimization. We also offer dedicated SEO packages to help you rank higher on Google over time.',
  },
  {
    q: 'What if I need changes after the website is launched?',
    a: 'We include 2 rounds of revisions in all plans before launch. Post-launch, we offer maintenance packages starting from ₹1,999/month. Small tweaks within 15 days of launch are free of charge.',
  },
  {
    q: 'Do you work with businesses outside your city?',
    a: 'Absolutely! We work with clients across India and internationally. All communication is done via WhatsApp, email, Zoom, or Google Meet. Distance is no barrier — we\'ve delivered successful projects for clients across 15+ cities.',
  },
  {
    q: 'How do payments work?',
    a: 'We follow a simple 50/50 payment structure — 50% advance to start the project, and 50% before final delivery. We accept UPI, bank transfer, and major payment gateways. All transactions are secure and documented.',
  },
  {
    q: 'What makes Akash Web Studio different from freelancers or agencies?',
    a: 'We combine the personal attention of a freelancer with the process and professionalism of an agency. You work directly with our core team (not outsourced), get transparent communication, fast delivery, and post-launch support — all at a fair price.',
  },
];

function FAQItem({ faq, index }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`glass rounded-2xl overflow-hidden transition-all duration-300 ${open ? 'ring-1 ring-primary-500/30' : ''}`}>
      <button
        className="w-full flex items-center justify-between p-5 text-left hover:bg-white/2 transition-colors duration-200"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        id={`faq-${index}`}
      >
        <span className="font-medium text-white pr-4 text-sm sm:text-base">{faq.q}</span>
        <div className={`flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-300 ${open ? 'bg-primary-600 text-white' : 'bg-white/5 text-slate-400'}`}>
          {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </div>
      </button>
      <div
        className={`overflow-hidden transition-all duration-400 ${open ? 'max-h-96' : 'max-h-0'}`}
      >
        <div className="px-5 pb-5 text-slate-400 text-sm leading-relaxed border-t border-white/5 pt-4">
          {faq.a}
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="faq" className="py-24 relative bg-dark-800" aria-label="Frequently asked questions">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm text-cyan-300 font-medium mb-4">
            <span>❓</span>
            <span>Common Questions</span>
          </div>
          <h2 className="section-title">
            <span className="text-white">Frequently Asked </span>
            <span className="gradient-text">Questions</span>
          </h2>
          <p className="section-subtitle">
            Everything you need to know about working with Akash Web Studio. Can't find an answer? Chat with us directly.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-slate-500 mb-4">Still have questions?</p>
          <a
            href="https://wa.me/919876543210?text=Hi%20Akash%2C%20I%20have%20a%20question%20about%20your%20web%20design%20services."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline inline-flex items-center gap-2 text-sm"
            id="faq-whatsapp-btn"
          >
            <span>💬</span>
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
    </section>
  );
}
