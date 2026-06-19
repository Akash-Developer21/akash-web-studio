import React from 'react';
import { Monitor, Code2, Megaphone, Building2, Wrench, TrendingUp, ArrowRight } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const services = [
  {
    icon: Monitor,
    title: 'Website Design',
    description: 'Pixel-perfect, visually stunning designs that capture your brand\'s essence and leave a lasting impression on every visitor.',
    color: 'from-indigo-500 to-purple-600',
    glow: 'rgba(99,102,241,0.3)',
    tags: ['UI/UX Design', 'Figma', 'Prototyping'],
  },
  {
    icon: Code2,
    title: 'Website Development',
    description: 'Clean, optimized code built for speed and performance. We craft responsive, SEO-ready websites using the latest technologies.',
    color: 'from-purple-500 to-pink-600',
    glow: 'rgba(168,85,247,0.3)',
    tags: ['React', 'Next.js', 'HTML/CSS'],
  },
  {
    icon: Megaphone,
    title: 'Landing Pages',
    description: 'High-converting landing pages engineered to turn visitors into customers. Every element is A/B-tested and conversion-optimized.',
    color: 'from-pink-500 to-rose-600',
    glow: 'rgba(236,72,153,0.3)',
    tags: ['Conversion Rate', 'A/B Testing', 'CRO'],
  },
  {
    icon: Building2,
    title: 'Business Websites',
    description: 'Complete business websites that establish authority, build trust, and showcase your products or services professionally.',
    color: 'from-blue-500 to-cyan-600',
    glow: 'rgba(59,130,246,0.3)',
    tags: ['Multi-page', 'CMS', 'E-Commerce'],
  },
  {
    icon: Wrench,
    title: 'Website Maintenance',
    description: 'Keep your website fast, secure, and up-to-date. We handle updates, backups, performance optimization, and bug fixes.',
    color: 'from-cyan-500 to-teal-600',
    glow: 'rgba(6,182,212,0.3)',
    tags: ['Security', 'Updates', '24/7 Support'],
  },
  {
    icon: TrendingUp,
    title: 'SEO Optimization',
    description: 'Dominate search engine rankings. Our technical and on-page SEO strategies drive organic traffic and measurable business growth.',
    color: 'from-teal-500 to-green-600',
    glow: 'rgba(20,184,166,0.3)',
    tags: ['On-Page SEO', 'Technical SEO', 'Analytics'],
  },
];

function ServiceCard({ service, index }) {
  const { ref, isVisible } = useScrollAnimation();
  const Icon = service.icon;

  return (
    <div
      ref={ref}
      className={`group relative glass rounded-2xl p-6 card-hover gradient-border cursor-default transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Background glow on hover */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `radial-gradient(circle at 50% 0%, ${service.glow}, transparent 70%)` }}
      />

      {/* Icon */}
      <div
        className={`relative w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}
      >
        <Icon size={26} className="text-white" />
      </div>

      {/* Content */}
      <h3 className="font-display font-semibold text-xl text-white mb-3 group-hover:gradient-text transition-all duration-300">
        {service.title}
      </h3>
      <p className="text-slate-400 text-sm leading-relaxed mb-4">{service.description}</p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {service.tags.map((tag) => (
          <span key={tag} className="text-xs px-2 py-1 rounded-md bg-white/5 text-slate-400 border border-white/5">
            {tag}
          </span>
        ))}
      </div>

      {/* Arrow */}
      <div className="flex items-center gap-1 text-primary-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <span>Learn more</span>
        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
      </div>
    </div>
  );
}

export default function Services() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation();

  return (
    <section id="services" className="py-24 relative bg-dark-800 bg-dots" aria-label="Services">
      {/* Top gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-700 ${titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm text-primary-300 font-medium mb-4">
            <span>💼</span>
            <span>What We Offer</span>
          </div>
          <h2 className="section-title">
            <span className="gradient-text">Services</span>{' '}
            <span className="text-white">Tailored for Growth</span>
          </h2>
          <p className="section-subtitle">
            From concept to launch, we deliver end-to-end web solutions that drive real results for your business.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-slate-500 text-sm mb-4">Not sure which service you need?</p>
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="btn-outline inline-flex items-center gap-2 text-sm px-6 py-3"
            id="services-cta-btn"
          >
            <span>Get a Free Consultation</span>
            <ArrowRight size={16} />
          </a>
        </div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />
    </section>
  );
}
