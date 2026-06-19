import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Clock, MessageCircle } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email Us',
    value: 'shashikant854503@gmail.com',
    href: 'mailto:shashikant854503@gmail.com',
    color: 'from-blue-500 to-indigo-600',
  },
  {
    icon: Phone,
    label: 'Call Us',
    value: '+91 8591396027',
    href: 'tel:+918591396027',
    color: 'from-green-500 to-teal-600',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Mumbai, Maharashtra, India',
    href: '#',
    color: 'from-rose-500 to-pink-600',
  },
  {
    icon: Clock,
    label: 'Working Hours',
    value: 'Mon–Sat, 9AM–7PM IST',
    href: '#',
    color: 'from-purple-500 to-violet-600',
  },
];

const services = [
  'Website Design',
  'Website Development',
  'Landing Page',
  'E-Commerce Website',
  'Website Maintenance',
  'SEO Optimization',
  'Other',
];

export default function Contact() {
  const { ref, isVisible } = useScrollAnimation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    budget: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative bg-dark-900 overflow-hidden" aria-label="Contact">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />
      <div className="orb w-80 h-80 bg-indigo-600 left-0 top-1/2 -translate-y-1/2" />
      <div className="orb w-60 h-60 bg-purple-600 right-0 bottom-0" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm text-primary-300 font-medium mb-4">
            <span>📞</span>
            <span>Let's Talk</span>
          </div>
          <h2 className="section-title">
            <span className="text-white">Start Your </span>
            <span className="gradient-text">Project Today</span>
          </h2>
          <p className="section-subtitle">
            Ready to build a website that drives real results? Fill out the form and we'll get back to you within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-5">
            {contactInfo.map((info) => {
              const Icon = info.icon;
              return (
                <a
                  key={info.label}
                  href={info.href}
                  className="flex items-center gap-4 glass rounded-2xl p-4 hover:bg-white/5 transition-all duration-200 group"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${info.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={20} className="text-white" />
                  </div>
                  <div>
                    <div className="text-slate-500 text-xs mb-0.5">{info.label}</div>
                    <div className="text-white font-medium text-sm">{info.value}</div>
                  </div>
                </a>
              );
            })}

            {/* WhatsApp CTA card */}
            <a
              href="https://wa.me/918591396027?text=Hi%20Akash%2C%20I%27m%20interested%20in%20getting%20a%20website%20built.%20Can%20we%20discuss%3F"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl p-5 transition-all duration-300 hover:scale-105 group"
              style={{
                background: 'linear-gradient(135deg, rgba(37,211,102,0.15), rgba(18,140,126,0.15))',
                border: '1px solid rgba(37,211,102,0.3)',
              }}
              id="contact-whatsapp-btn"
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300"
                style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}>
                <MessageCircle size={22} className="text-white" />
              </div>
              <div>
                <div className="text-green-400 font-semibold text-sm">Chat on WhatsApp</div>
                <div className="text-slate-400 text-xs">Typically replies in minutes</div>
              </div>
              <div className="ml-auto">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              </div>
            </a>

            {/* Response time */}
            <div className="glass rounded-2xl p-5">
              <div className="text-sm font-semibold text-white mb-3">⚡ Quick Response Guarantee</div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">WhatsApp response</span>
                  <span className="text-green-400 font-medium">Within 30 mins</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Email response</span>
                  <span className="text-blue-400 font-medium">Within 24 hours</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Free consultation call</span>
                  <span className="text-purple-400 font-medium">Next business day</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="h-full glass rounded-2xl p-10 flex flex-col items-center justify-center text-center gradient-border">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center mb-6 animate-bounce">
                  <CheckCircle2 size={40} className="text-white" />
                </div>
                <h3 className="font-display font-bold text-2xl text-white mb-3">Message Received! 🎉</h3>
                <p className="text-slate-400 mb-6">
                  Thank you for reaching out! We've received your inquiry and will get back to you within 24 hours. 
                  For faster response, feel free to chat with us on WhatsApp.
                </p>
                <a
                  href="https://wa.me/918591396027"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-sm inline-flex items-center gap-2 relative z-10"
                >
                  <span className="relative z-10">💬 Chat on WhatsApp</span>
                </a>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="glass rounded-2xl p-6 sm:p-8 space-y-5 gradient-border"
                noValidate
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
                      Your Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-primary-500 focus:bg-white/8 transition-all duration-200"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="XYZ@example.com"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-primary-500 focus:bg-white/8 transition-all duration-200"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-slate-300 mb-2">
                      Phone / WhatsApp
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 XXXXXXXXXX"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-primary-500 focus:bg-white/8 transition-all duration-200"
                    />
                  </div>
                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-slate-300 mb-2">
                      Service Needed *
                    </label>
                    <select
                      id="service"
                      name="service"
                      required
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full bg-dark-700 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-primary-500 transition-all duration-200 appearance-none cursor-pointer"
                    >
                      <option value="" disabled>Select a service...</option>
                      {services.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="budget" className="block text-sm font-medium text-slate-300 mb-2">
                    Budget Range
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full bg-dark-700 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-primary-500 transition-all duration-200 appearance-none cursor-pointer"
                  >
                    <option value="" disabled>Select budget range...</option>
                    <option value="under-10k">Under ₹10,000</option>
                    <option value="10k-20k">₹10,000 – ₹20,000</option>
                    <option value="20k-40k">₹20,000 – ₹40,000</option>
                    <option value="40k+">₹40,000+</option>
                    <option value="discuss">Let's discuss</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">
                    Tell Us About Your Project *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your business, what kind of website you need, your target audience, any specific features you want..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-primary-500 focus:bg-white/8 transition-all duration-200 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full flex items-center justify-center gap-2 text-sm relative z-10 disabled:opacity-70"
                  id="contact-submit-btn"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin relative z-10" />
                      <span className="relative z-10">Sending...</span>
                    </>
                  ) : (
                    <>
                      <span className="relative z-10">Send Message & Get Free Consultation</span>
                      <Send size={16} className="relative z-10" />
                    </>
                  )}
                </button>

                <p className="text-slate-600 text-xs text-center">
                  🔒 Your information is 100% confidential. No spam, ever.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
