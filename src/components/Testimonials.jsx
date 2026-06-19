import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const testimonials = [
  {
    name: 'Ravi Kumar',
    role: 'Owner',
    business: 'Spice Garden Restaurant',
    avatar: '👨‍🍳',
    rating: 5,
    review: 'Akash Web Studio completely transformed our online presence. Within the first month of launching, we saw a 3x increase in online reservations. The website is absolutely stunning and our customers love it. Best investment we\'ve made for our business!',
    metric: '3x reservations',
    location: 'Mumbai',
  },
  {
    name: 'Priya Sharma',
    role: 'Founder',
    business: 'IronEdge Fitness',
    avatar: '👩‍💼',
    rating: 5,
    review: 'I was blown away by the quality and speed of delivery. Akash and his team understood our brand perfectly and delivered a gym website that reflects our energy and values. Membership sign-ups increased by 60% after launch. Highly recommend!',
    metric: '+60% sign-ups',
    location: 'Bangalore',
  },
  {
    name: 'Arjun Mehta',
    role: 'CEO',
    business: 'NovaTech Solutions',
    avatar: '👨‍💻',
    rating: 5,
    review: 'Professional, responsive, and genuinely talented. They built our SaaS landing page in just 8 days and the conversion rate jumped from 1.2% to 8.1%. The team is available, communicative, and truly cares about your success. 10/10!',
    metric: '8.1% conversion',
    location: 'Pune',
  },
  {
    name: 'Ananya Iyer',
    role: 'Director',
    business: 'Bloom Beauty Salon',
    avatar: '👩‍🎨',
    rating: 5,
    review: 'The website they designed for our salon is beyond beautiful. It perfectly captures the luxury experience we offer. The online booking system alone has saved us hours of phone calls daily. Our clients constantly compliment the website!',
    metric: '90% booking online',
    location: 'Chennai',
  },
  {
    name: 'Suresh Patel',
    role: 'Managing Partner',
    business: 'LegalEase Advocates',
    avatar: '👨‍⚖️',
    rating: 5,
    review: 'We needed a professional website that conveys trust and authority. Akash Web Studio delivered exactly that. Our client inquiries through the website have doubled. The team was professional throughout and delivered ahead of schedule.',
    metric: '2x client inquiries',
    location: 'Delhi',
  },
  {
    name: 'Meera Nair',
    role: 'Founder',
    business: 'GreenLeaf Organics',
    avatar: '🌿',
    rating: 5,
    review: 'From the first call to launch day, the experience was seamless. They understood our brand story and built an e-commerce website that feels authentic and converts beautifully. Our online sales grew by 290% in the first quarter!',
    metric: '+290% online sales',
    location: 'Kochi',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const { ref, isVisible } = useScrollAnimation();

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  const t = testimonials[current];

  return (
    <section id="testimonials" className="py-24 relative bg-dark-800 overflow-hidden" aria-label="Testimonials">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-pink-500/30 to-transparent" />
      <div className="orb w-80 h-80 bg-pink-500 left-1/4 top-1/2 -translate-y-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm text-pink-300 font-medium mb-4">
            <span>💬</span>
            <span>Client Stories</span>
          </div>
          <h2 className="section-title">
            <span className="text-white">What Our </span>
            <span className="gradient-text">Clients Say</span>
          </h2>
          <p className="section-subtitle">
            Real reviews from real businesses who chose Akash Web Studio to transform their online presence.
          </p>
        </div>

        {/* All testimonial cards grid */}
        <div className="hidden lg:grid grid-cols-3 gap-6 mb-12">
          {testimonials.map((t, i) => {
            const { ref: cardRef, isVisible: cardVisible } = useScrollAnimation(0.05);
            return (
              <div
                key={t.name}
                ref={cardRef}
                className={`glass rounded-2xl p-6 card-hover gradient-border transition-all duration-700 ${
                  cardVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                {/* Quote */}
                <Quote size={20} className="text-primary-400 mb-3 opacity-60" />
                <p className="text-slate-300 text-sm leading-relaxed mb-6 italic">"{t.review}"</p>

                {/* Metric */}
                <div className="glass rounded-xl px-3 py-2 inline-block mb-4">
                  <span className="text-green-400 font-bold text-sm">{t.metric}</span>
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={12} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>

                {/* Profile */}
                <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center text-xl">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-white text-sm">{t.name}</div>
                    <div className="text-slate-500 text-xs">{t.role} · {t.business}</div>
                    <div className="text-slate-600 text-xs">📍 {t.location}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile carousel */}
        <div className="lg:hidden">
          <div className="glass rounded-2xl p-6 gradient-border mb-6 transition-all duration-500">
            <Quote size={24} className="text-primary-400 mb-4 opacity-60" />
            <p className="text-slate-300 leading-relaxed mb-6 italic">"{t.review}"</p>
            <div className="glass rounded-xl px-3 py-2 inline-block mb-4">
              <span className="text-green-400 font-bold text-sm">{t.metric}</span>
            </div>
            <div className="flex gap-1 mb-4">
              {[...Array(t.rating)].map((_, i) => (
                <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <div className="flex items-center gap-3 pt-4 border-t border-white/5">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center text-2xl">
                {t.avatar}
              </div>
              <div>
                <div className="font-semibold text-white">{t.name}</div>
                <div className="text-slate-400 text-sm">{t.role} · {t.business}</div>
                <div className="text-slate-500 text-xs">📍 {t.location}</div>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center gap-4">
            <button onClick={prev} className="glass p-3 rounded-xl hover:bg-white/10 transition-all" aria-label="Previous testimonial">
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${i === current ? 'w-6 bg-primary-500' : 'w-2 bg-white/20'}`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button onClick={next} className="glass p-3 rounded-xl hover:bg-white/10 transition-all" aria-label="Next testimonial">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Overall Rating */}
        <div className="text-center mt-12">
          <div className="glass inline-flex flex-col sm:flex-row items-center gap-4 px-8 py-5 rounded-2xl">
            <div className="flex flex-col items-center">
              <div className="flex gap-1 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <span className="text-3xl font-display font-black text-white">5.0</span>
              <span className="text-slate-500 text-xs">Average Rating</span>
            </div>
            <div className="w-px h-12 bg-white/10 hidden sm:block" />
            <div className="flex flex-col items-center">
              <span className="text-3xl font-display font-black gradient-text">150+</span>
              <span className="text-slate-500 text-xs">Happy Clients</span>
            </div>
            <div className="w-px h-12 bg-white/10 hidden sm:block" />
            <div className="flex flex-col items-center">
              <span className="text-3xl font-display font-black text-green-400">98%</span>
              <span className="text-slate-500 text-xs">Client Retention</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-pink-500/30 to-transparent" />
    </section>
  );
}
