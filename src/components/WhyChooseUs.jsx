import React from 'react';
import { Zap, Sparkles, Smartphone, BadgeDollarSign, HeartHandshake, CheckCircle2 } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const reasons = [
  {
    icon: Zap,
    title: 'Fast Delivery',
    description: 'We move at startup speed. Get your professional website live in as little as 7 days — without compromising on quality.',
    highlight: '7-Day Delivery',
    color: 'from-yellow-400 to-orange-500',
    glow: 'rgba(234,179,8,0.2)',
  },
  {
    icon: Sparkles,
    title: 'Modern Design',
    description: 'Cutting-edge aesthetics combined with timeless UX principles. Your website will look premium in 2025 and beyond.',
    highlight: 'Award-winning UI',
    color: 'from-purple-400 to-indigo-600',
    glow: 'rgba(168,85,247,0.2)',
  },
  {
    icon: Smartphone,
    title: 'Mobile Responsive',
    description: 'Over 70% of web traffic is mobile. Every website we build is mobile-first, ensuring a flawless experience on all devices.',
    highlight: 'All Devices Perfect',
    color: 'from-cyan-400 to-blue-600',
    glow: 'rgba(6,182,212,0.2)',
  },
  {
    icon: BadgeDollarSign,
    title: 'Affordable Pricing',
    description: 'Premium quality shouldn\'t cost a fortune. Our transparent, flexible pricing plans are designed to fit every budget.',
    highlight: 'Starting at ₹8,999',
    color: 'from-green-400 to-teal-600',
    glow: 'rgba(34,197,94,0.2)',
  },
  {
    icon: HeartHandshake,
    title: 'Ongoing Support',
    description: 'Your success is our priority. We provide dedicated post-launch support, maintenance, and continuous improvements.',
    highlight: '24/7 Support',
    color: 'from-pink-400 to-rose-600',
    glow: 'rgba(244,114,182,0.2)',
  },
  {
    icon: CheckCircle2,
    title: 'Results-Driven',
    description: 'We don\'t just build beautiful websites — we build websites that generate leads, drive sales, and grow your business.',
    highlight: 'Proven ROI',
    color: 'from-indigo-400 to-purple-600',
    glow: 'rgba(129,140,248,0.2)',
  },
];

function ReasonCard({ reason, index }) {
  const { ref, isVisible } = useScrollAnimation();
  const Icon = reason.icon;

  return (
    <div
      ref={ref}
      className={`group relative overflow-hidden glass rounded-2xl p-6 transition-all duration-700 card-hover ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      {/* Background glow */}
      <div
        className="absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-3xl"
        style={{ background: reason.glow }}
      />

      <div className="relative">
        {/* Icon with gradient bg */}
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${reason.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
          <Icon size={22} className="text-white" />
        </div>

        {/* Highlight badge */}
        <div className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 mb-3">
          {reason.highlight}
        </div>

        <h3 className="font-display font-bold text-lg text-white mb-2">{reason.title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed">{reason.description}</p>
      </div>
    </div>
  );
}

export default function WhyChooseUs() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="why-us" className="py-24 relative bg-dark-900 overflow-hidden" aria-label="Why choose us">
      {/* Decorative orb */}
      <div className="orb w-96 h-96 bg-primary-500 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm text-primary-300 font-medium mb-4">
            <span>⭐</span>
            <span>Why Clients Love Us</span>
          </div>
          <h2 className="section-title">
            <span className="text-white">Why Choose </span>
            <span className="gradient-text">Akash Web Studio?</span>
          </h2>
          <p className="section-subtitle">
            We combine creativity, technical excellence, and business strategy to deliver websites that truly work.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map((reason, i) => (
            <ReasonCard key={reason.title} reason={reason} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
