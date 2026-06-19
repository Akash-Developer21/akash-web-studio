import React, { useState } from 'react';
import { Check, X, Zap, Crown, ArrowRight, Star } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const plans = [
  {
    name: 'Starter',
    tagline: 'Perfect for Local Shops',
    price: '8,999',
    period: 'one-time',
    icon: Zap,
    color: 'from-blue-500 to-cyan-600',
    borderColor: 'border-blue-500/30',
    glowColor: 'rgba(59,130,246,0.2)',
    popular: false,
    emoji: '🚀',
    features: [
      { text: 'Up to 5 Pages', included: true },
      { text: 'Mobile Responsive Design', included: true },
      { text: 'Contact Form', included: true },
      { text: 'Basic SEO Setup', included: true },
      { text: 'Google Maps Integration', included: true },
      { text: 'WhatsApp Button', included: true },
      { text: 'Social Media Links', included: true },
      { text: 'E-Commerce Features', included: false },
      { text: 'Blog / CMS', included: false },
      { text: 'Advanced Animations', included: false },
      { text: 'Priority Support', included: false },
      { text: 'Monthly Maintenance', included: false },
    ],
    cta: 'Get Started',
    delivery: '5-7 Days',
  },
  {
    name: 'Business',
    tagline: 'Best for Growing Businesses',
    price: '18,999',
    period: 'one-time',
    icon: Crown,
    color: 'from-primary-500 to-purple-600',
    borderColor: 'border-primary-500/50',
    glowColor: 'rgba(99,102,241,0.3)',
    popular: true,
    emoji: '💼',
    features: [
      { text: 'Up to 10 Pages', included: true },
      { text: 'Mobile Responsive Design', included: true },
      { text: 'Contact Form + WhatsApp', included: true },
      { text: 'Advanced SEO Optimization', included: true },
      { text: 'Blog / CMS Integration', included: true },
      { text: 'Google Analytics', included: true },
      { text: 'Social Media Links', included: true },
      { text: 'E-Commerce (up to 50 products)', included: true },
      { text: 'Advanced Animations', included: true },
      { text: 'Google My Business Setup', included: true },
      { text: 'Priority Support (1 month)', included: true },
      { text: 'Monthly Maintenance', included: false },
    ],
    cta: 'Most Popular',
    delivery: '7-10 Days',
  },
  {
    name: 'Premium',
    tagline: 'For Ambitious Brands',
    price: '35,999',
    period: 'one-time',
    icon: Star,
    color: 'from-purple-500 to-pink-600',
    borderColor: 'border-purple-500/40',
    glowColor: 'rgba(168,85,247,0.25)',
    popular: false,
    emoji: '👑',
    features: [
      { text: 'Unlimited Pages', included: true },
      { text: 'Custom Mobile App Design', included: true },
      { text: 'Full E-Commerce Solution', included: true },
      { text: 'Technical SEO + Content Strategy', included: true },
      { text: 'Blog / CMS (full access)', included: true },
      { text: 'Google Analytics + Heatmaps', included: true },
      { text: 'Email Marketing Integration', included: true },
      { text: 'Payment Gateway', included: true },
      { text: 'Custom Animations & 3D', included: true },
      { text: 'Google My Business + Reviews', included: true },
      { text: 'Priority Support (3 months)', included: true },
      { text: 'Monthly Maintenance (6 months)', included: true },
    ],
    cta: 'Go Premium',
    delivery: '10-14 Days',
  },
];

function PlanCard({ plan, index }) {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const Icon = plan.icon;

  return (
    <div
      ref={ref}
      className={`relative transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {plan.popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
          <div className="bg-gradient-to-r from-primary-500 to-purple-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-glow-sm whitespace-nowrap">
            ⭐ Most Popular
          </div>
        </div>
      )}

      <div
        className={`h-full glass rounded-2xl border ${plan.borderColor} overflow-hidden transition-all duration-500 card-hover ${plan.popular ? 'ring-1 ring-primary-500/40' : ''}`}
        style={{ boxShadow: plan.popular ? `0 0 40px ${plan.glowColor}` : 'none' }}
      >
        {/* Top gradient bar */}
        <div className={`h-1 bg-gradient-to-r ${plan.color}`} />

        <div className="p-8">
          {/* Icon + Badge */}
          <div className="flex items-center gap-3 mb-6">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${plan.color} flex items-center justify-center shadow-lg`}>
              <span className="text-xl">{plan.emoji}</span>
            </div>
            <div>
              <div className="font-display font-bold text-xl text-white">{plan.name}</div>
              <div className="text-slate-500 text-xs">{plan.tagline}</div>
            </div>
          </div>

          {/* Price */}
          <div className="mb-6">
            <div className="flex items-baseline gap-1">
              <span className="text-slate-400 text-lg">₹</span>
              <span className="font-display font-black text-4xl text-white">{plan.price}</span>
            </div>
            <div className="flex items-center gap-3 mt-1">
              <span className="text-slate-500 text-sm">{plan.period}</span>
              <span className="text-xs glass px-2 py-0.5 rounded-full text-slate-400">⏱ {plan.delivery}</span>
            </div>
          </div>

          {/* CTA */}
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
            className={`block w-full text-center py-3.5 px-6 rounded-xl font-semibold text-sm transition-all duration-300 mb-6 ${
              plan.popular
                ? 'btn-primary relative z-10'
                : 'btn-outline'
            }`}
            id={`pricing-${plan.name.toLowerCase()}-btn`}
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              {plan.cta}
              <ArrowRight size={14} />
            </span>
          </a>

          {/* Divider */}
          <div className="h-px bg-white/5 mb-6" />

          {/* Features */}
          <ul className="space-y-3">
            {plan.features.map((feature) => (
              <li key={feature.text} className="flex items-center gap-3">
                {feature.included ? (
                  <Check size={15} className="text-green-400 flex-shrink-0" />
                ) : (
                  <X size={15} className="text-slate-600 flex-shrink-0" />
                )}
                <span className={`text-sm ${feature.included ? 'text-slate-300' : 'text-slate-600 line-through'}`}>
                  {feature.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function Pricing() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="pricing" className="py-24 relative bg-dark-900" aria-label="Pricing">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />
      <div className="orb w-96 h-96 bg-primary-700 right-1/4 bottom-0" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm text-primary-300 font-medium mb-4">
            <span>💰</span>
            <span>Transparent Pricing</span>
          </div>
          <h2 className="section-title">
            <span className="text-white">Simple, </span>
            <span className="gradient-text">Honest Pricing</span>
          </h2>
          <p className="section-subtitle">
            No hidden fees, no surprises. Choose a plan that fits your budget and goals.
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {plans.map((plan, i) => (
            <PlanCard key={plan.name} plan={plan} index={i} />
          ))}
        </div>

        {/* Custom quote note */}
        <div className="text-center mt-12">
          <div className="glass rounded-2xl inline-flex flex-col sm:flex-row items-center gap-4 px-8 py-5">
            <span className="text-3xl">🤝</span>
            <div className="text-left">
              <div className="text-white font-semibold">Need a custom solution?</div>
              <div className="text-slate-400 text-sm">Every business is unique. Get a personalized quote for your project.</div>
            </div>
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="btn-outline text-sm px-6 py-3 whitespace-nowrap"
              id="custom-quote-btn"
            >
              Get Custom Quote
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />
    </section>
  );
}
