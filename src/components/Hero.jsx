import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Play, Star, ChevronDown } from 'lucide-react';

const stats = [
  { value: '150+', label: 'Projects Delivered' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '5★', label: 'Average Rating' },
  { value: '3yr+', label: 'Experience' },
];

function Particle({ style }) {
  return (
    <div
      className="particle"
      style={{
        width: style.size,
        height: style.size,
        background: style.color,
        left: style.left,
        top: style.top,
        animationDuration: style.duration,
        animationDelay: style.delay,
        opacity: style.opacity,
        filter: `blur(${style.blur})`,
      }}
    />
  );
}

export default function Hero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const particles = [
    { size: '300px', color: 'rgba(99,102,241,0.15)', left: '-5%', top: '10%', duration: '8s', delay: '0s', opacity: 1, blur: '80px' },
    { size: '250px', color: 'rgba(168,85,247,0.12)', left: '60%', top: '-10%', duration: '10s', delay: '1s', opacity: 1, blur: '80px' },
    { size: '200px', color: 'rgba(236,72,153,0.1)', left: '80%', top: '50%', duration: '7s', delay: '2s', opacity: 1, blur: '80px' },
    { size: '180px', color: 'rgba(59,130,246,0.1)', left: '20%', top: '70%', duration: '9s', delay: '0.5s', opacity: 1, blur: '60px' },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-dark-900 bg-grid"
      aria-label="Hero section"
    >
      {/* Animated orbs */}
      {particles.map((p, i) => (
        <Particle key={i} style={p} />
      ))}

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-dark-900 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="text-center">
          {/* Badge */}
          <div
            className={`inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm text-primary-300 font-medium mb-8 border-glow-animate transition-all duration-700 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <div className="w-2 h-2 rounded-full bg-primary-400 animate-pulse" />
            <span>🚀 Open for Projects – Limited Slots Available</span>
          </div>

          {/* Main Heading */}
          <h1
            className={`font-display font-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-tight mb-6 transition-all duration-700 delay-100 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <span className="text-white block">We Build Websites</span>
            <span className="block gradient-text">That Convert</span>
            <span className="text-white block text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
              & Grow Your Business
            </span>
          </h1>

          {/* Sub-headline */}
          <p
            className={`text-slate-400 text-lg sm:text-xl md:text-2xl max-w-3xl mx-auto mb-10 leading-relaxed transition-all duration-700 delay-200 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Premium web design and development for small businesses, restaurants, gyms, and startups.
            We deliver{' '}
            <span className="text-primary-300 font-semibold">stunning, fast, and mobile-first</span>{' '}
            websites that make your brand unforgettable.
          </p>

          {/* CTA Buttons */}
          <div
            className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 transition-all duration-700 delay-300 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="btn-primary group flex items-center gap-2 text-base"
              id="hero-primary-cta"
            >
              <span className="relative z-10">Get a Free Consultation</span>
              <ArrowRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform duration-200" />
            </a>
            <a
              href="#portfolio"
              onClick={(e) => { e.preventDefault(); document.querySelector('#portfolio')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="btn-outline group flex items-center gap-2 text-base"
              id="hero-secondary-cta"
            >
              <Play size={16} className="group-hover:scale-110 transition-transform duration-200" />
              <span>View Our Work</span>
            </a>
          </div>

          {/* Stats */}
          <div
            className={`grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto mb-16 transition-all duration-700 delay-500 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {stats.map((stat, i) => (
              <div key={i} className="glass rounded-2xl p-4 gradient-border">
                <div className="text-2xl sm:text-3xl font-display font-bold gradient-text mb-1">
                  {stat.value}
                </div>
                <div className="text-slate-500 text-xs sm:text-sm">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Trust Indicators */}
          <div className={`flex flex-wrap items-center justify-center gap-6 transition-all duration-700 delay-700 ${visible ? 'opacity-100' : 'opacity-0'}`}>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
              ))}
              <span className="text-slate-400 text-sm ml-2">5.0 on Google</span>
            </div>
            <div className="w-px h-4 bg-white/10" />
            <div className="text-slate-400 text-sm">✓ No upfront fees on consultation</div>
            <div className="w-px h-4 bg-white/10" />
            <div className="text-slate-400 text-sm">✓ 7-day delivery available</div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-slate-600 text-xs">Scroll to explore</span>
        <ChevronDown size={20} className="text-slate-600" />
      </div>
    </section>
  );
}
