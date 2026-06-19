import React, { useState } from 'react';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const portfolioItems = [
  {
    id: 1,
    title: 'Spice Garden Restaurant',
    category: 'Restaurant',
    description: 'A visually stunning restaurant website with online reservation, menu showcase, and seamless mobile experience.',
    tags: ['UI/UX', 'React', 'Booking System'],
    gradient: 'from-orange-500 via-red-500 to-pink-600',
    accent: '#f97316',
    stats: { traffic: '+240%', conversion: '4.8%', time: '6 days' },
    emoji: '🍛',
  },
  {
    id: 2,
    title: 'IronEdge Fitness',
    category: 'Gym & Fitness',
    description: 'High-energy gym website featuring membership plans, class schedules, trainer profiles, and an interactive gallery.',
    tags: ['Conversion', 'Next.js', 'CMS'],
    gradient: 'from-cyan-500 via-blue-600 to-indigo-600',
    accent: '#06b6d4',
    stats: { traffic: '+180%', conversion: '6.2%', time: '5 days' },
    emoji: '💪',
  },
  {
    id: 3,
    title: 'NovaTech Solutions',
    category: 'Startup / SaaS',
    description: 'Modern SaaS landing page with animated product demos, feature comparison, pricing tables, and CTA optimization.',
    tags: ['SaaS', 'React', 'Animation'],
    gradient: 'from-violet-500 via-purple-600 to-indigo-600',
    accent: '#8b5cf6',
    stats: { traffic: '+320%', conversion: '8.1%', time: '8 days' },
    emoji: '🚀',
  },
  {
    id: 4,
    title: 'Bloom Beauty Salon',
    category: 'Beauty & Wellness',
    description: 'Elegant salon website with service booking, before/after gallery, and loyalty program integration.',
    tags: ['Booking', 'Tailwind', 'E-commerce'],
    gradient: 'from-rose-500 via-pink-500 to-fuchsia-600',
    accent: '#f43f5e',
    stats: { traffic: '+160%', conversion: '5.4%', time: '5 days' },
    emoji: '💄',
  },
  {
    id: 5,
    title: 'GreenLeaf Organics',
    category: 'E-Commerce',
    description: 'Full-featured e-commerce website for an organic products brand with product catalog, cart, and payment gateway.',
    tags: ['E-Commerce', 'Payment', 'SEO'],
    gradient: 'from-green-500 via-teal-500 to-emerald-600',
    accent: '#10b981',
    stats: { traffic: '+290%', conversion: '3.9%', time: '10 days' },
    emoji: '🌿',
  },
  {
    id: 6,
    title: 'LegalEase Advocates',
    category: 'Professional Services',
    description: 'Professional law firm website with case studies, attorney profiles, consultation booking, and secure contact forms.',
    tags: ['Corporate', 'Forms', 'CMS'],
    gradient: 'from-slate-500 via-blue-600 to-indigo-700',
    accent: '#3b82f6',
    stats: { traffic: '+120%', conversion: '7.3%', time: '7 days' },
    emoji: '⚖️',
  },
];

const categories = ['All', 'Restaurant', 'Gym & Fitness', 'Startup / SaaS', 'Beauty & Wellness', 'E-Commerce', 'Professional Services'];

function PortfolioCard({ item, index }) {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <div
      ref={ref}
      className={`group relative overflow-hidden glass rounded-2xl card-hover transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Gradient Hero Area */}
      <div className={`relative h-52 bg-gradient-to-br ${item.gradient} overflow-hidden`}>
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-grid opacity-20" />
        
        {/* Emoji/Icon center */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-8xl opacity-40 group-hover:opacity-60 group-hover:scale-110 transition-all duration-500">
            {item.emoji}
          </span>
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
          <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            <div className="glass-strong rounded-xl px-4 py-2 flex items-center gap-2 text-white text-sm font-medium">
              <ExternalLink size={14} />
              View Project
            </div>
          </div>
        </div>

        {/* Category badge */}
        <div className="absolute top-4 left-4">
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-black/40 text-white backdrop-blur-md border border-white/20">
            {item.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-display font-bold text-lg text-white mb-2 group-hover:text-primary-300 transition-colors duration-200">
          {item.title}
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-4">{item.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {item.tags.map((tag) => (
            <span key={tag} className="text-xs px-2 py-1 rounded-md bg-white/5 text-slate-400 border border-white/5">
              {tag}
            </span>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2 pt-4 border-t border-white/5">
          <div className="text-center">
            <div className="text-sm font-bold text-green-400">{item.stats.traffic}</div>
            <div className="text-xs text-slate-500">Traffic</div>
          </div>
          <div className="text-center">
            <div className="text-sm font-bold text-primary-400">{item.stats.conversion}</div>
            <div className="text-xs text-slate-500">Conversion</div>
          </div>
          <div className="text-center">
            <div className="text-sm font-bold text-purple-400">{item.stats.time}</div>
            <div className="text-xs text-slate-500">Delivered</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All');
  const { ref, isVisible } = useScrollAnimation();

  const filtered = activeFilter === 'All'
    ? portfolioItems
    : portfolioItems.filter((item) => item.category === activeFilter);

  return (
    <section id="portfolio" className="py-24 relative bg-dark-800" aria-label="Portfolio">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          ref={ref}
          className={`text-center mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm text-purple-300 font-medium mb-4">
            <span>🎨</span>
            <span>Our Work</span>
          </div>
          <h2 className="section-title">
            <span className="text-white">Portfolio </span>
            <span className="gradient-text">Showcase</span>
          </h2>
          <p className="section-subtitle">
            Real projects, real results. Explore the websites we've crafted for businesses across industries.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                activeFilter === cat
                  ? 'bg-primary-600 text-white shadow-glow-sm'
                  : 'glass text-slate-400 hover:text-white hover:bg-white/5'
              }`}
              id={`filter-${cat.toLowerCase().replace(/\s+/g, '-').replace(/\//g, '-')}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, i) => (
            <PortfolioCard key={item.id} item={item} index={i} />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="btn-primary inline-flex items-center gap-2"
            id="portfolio-cta-btn"
          >
            <span className="relative z-10">Start Your Project</span>
            <ArrowRight size={16} className="relative z-10" />
          </a>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
    </section>
  );
}
