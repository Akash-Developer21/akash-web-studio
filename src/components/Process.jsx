import React from 'react';
import { Search, Palette, Code, Rocket, CheckCircle } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Discovery',
    description: 'We start with a deep dive into your business, goals, target audience, and competitors. A clear strategy forms the backbone of every successful project.',
    duration: '1-2 Days',
    deliverables: ['Brand questionnaire', 'Competitor analysis', 'Project brief', 'Timeline plan'],
    color: 'from-indigo-500 to-purple-600',
    glow: '#6366f1',
  },
  {
    number: '02',
    icon: Palette,
    title: 'Design',
    description: 'Our designers craft stunning wireframes and high-fidelity mockups. Every pixel is intentional — from color palette to typography to micro-interactions.',
    duration: '2-3 Days',
    deliverables: ['Wireframes', 'UI mockups', 'Design system', 'Client revisions'],
    color: 'from-purple-500 to-pink-600',
    glow: '#a855f7',
  },
  {
    number: '03',
    icon: Code,
    title: 'Development',
    description: 'Clean, optimized code brings the design to life. We build with performance, SEO, and accessibility in mind — resulting in a website that ranks and converts.',
    duration: '3-5 Days',
    deliverables: ['Responsive HTML/CSS', 'React components', 'SEO optimization', 'Speed optimization'],
    color: 'from-cyan-500 to-blue-600',
    glow: '#06b6d4',
  },
  {
    number: '04',
    icon: Rocket,
    title: 'Launch',
    description: 'After thorough testing across all devices and browsers, we deploy your website to production. We monitor performance and provide training for easy management.',
    duration: '1-2 Days',
    deliverables: ['Cross-browser testing', 'Deployment', 'Google Analytics', 'Handover training'],
    color: 'from-green-500 to-teal-600',
    glow: '#10b981',
  },
];

export default function Process() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="process" className="py-24 relative bg-dark-900 overflow-hidden" aria-label="Our process">
      {/* Decorative elements */}
      <div className="orb w-80 h-80 bg-purple-500 right-0 top-1/4" />
      <div className="orb w-60 h-60 bg-indigo-500 left-0 bottom-1/4" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm text-primary-300 font-medium mb-4">
            <span>⚡</span>
            <span>How We Work</span>
          </div>
          <h2 className="section-title">
            <span className="text-white">Our </span>
            <span className="gradient-text">4-Step Process</span>
          </h2>
          <p className="section-subtitle">
            A proven, transparent workflow that gets your website built fast — without sacrificing quality or communication.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-indigo-500 via-purple-500 via-cyan-500 to-green-500 opacity-30" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => {
              const { ref: stepRef, isVisible: stepVisible } = useScrollAnimation(0.1);
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  ref={stepRef}
                  className={`group relative transition-all duration-700 ${
                    stepVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${i * 150}ms` }}
                >
                  {/* Step number + icon */}
                  <div className="flex flex-col items-center text-center mb-6">
                    <div className="relative mb-4">
                      <div
                        className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:shadow-glow-md transition-all duration-300`}
                        style={{ boxShadow: `0 0 30px ${step.glow}40` }}
                      >
                        <Icon size={28} className="text-white" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-dark-700 border border-white/10 flex items-center justify-center text-xs font-bold text-slate-300">
                        {step.number}
                      </div>
                    </div>
                    <div className="text-xs text-slate-500 mb-2">⏱ {step.duration}</div>
                    <h3 className="font-display font-bold text-xl text-white mb-3">{step.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
                  </div>

                  {/* Deliverables */}
                  <div className="glass rounded-xl p-4">
                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Deliverables</div>
                    <ul className="space-y-2">
                      {step.deliverables.map((d) => (
                        <li key={d} className="flex items-center gap-2 text-xs text-slate-400">
                          <CheckCircle size={12} className="text-green-400 flex-shrink-0" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom note */}
        <div className="text-center mt-12">
          <div className="glass inline-flex items-center gap-3 px-6 py-3 rounded-2xl">
            <span className="text-2xl">🎯</span>
            <span className="text-slate-300 text-sm">
              Average project delivery:{' '}
              <span className="text-primary-300 font-semibold">7–14 business days</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
