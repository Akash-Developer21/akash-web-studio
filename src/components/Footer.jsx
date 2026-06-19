import React from 'react';
import { Zap, Mail, Phone, MessageCircle, ArrowRight, Heart } from 'lucide-react';

const quickLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

const services = [
  { label: 'Website Design', href: '#services' },
  { label: 'Website Development', href: '#services' },
  { label: 'Landing Pages', href: '#services' },
  { label: 'Business Websites', href: '#services' },
  { label: 'Website Maintenance', href: '#services' },
  { label: 'SEO Optimization', href: '#services' },
];

// Inline SVG social icons (lucide-react doesn't export Facebook/Instagram/Twitter/etc.)
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
  </svg>
);

const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const YoutubeIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/>
  </svg>
);

const socials = [
  { Icon: InstagramIcon, href: '#', label: 'Instagram', color: 'hover:text-pink-400' },
  { Icon: TwitterIcon, href: '#', label: 'Twitter', color: 'hover:text-sky-400' },
  { Icon: LinkedinIcon, href: '#', label: 'LinkedIn', color: 'hover:text-blue-400' },
  { Icon: FacebookIcon, href: '#', label: 'Facebook', color: 'hover:text-blue-500' },
  { Icon: YoutubeIcon, href: '#', label: 'YouTube', color: 'hover:text-red-400' },
];

function scrollTo(href) {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

export default function Footer() {
  return (
    <footer className="relative bg-dark-800 pt-20 pb-8" aria-label="Site footer">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <a
              href="#hero"
              onClick={(e) => { e.preventDefault(); scrollTo('#hero'); }}
              className="flex items-center gap-2 mb-5 group"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center shadow-glow-sm">
                <Zap size={20} className="text-white" />
              </div>
              <span className="font-display font-bold text-xl">
                <span className="gradient-text">Akash</span>
                <span className="text-white"> Web Studio</span>
              </span>
            </a>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              Premium web design & development agency crafting stunning, conversion-focused websites for businesses that want to grow online.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {socials.map(({ Icon, href, label, color }) => (
                <a
                  key={label}
                  href={href}
                  className={`w-9 h-9 glass rounded-xl flex items-center justify-center text-slate-500 ${color} transition-all duration-200 hover:bg-white/10 hover:scale-110`}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-white mb-5 text-sm tracking-wide uppercase">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    onClick={(e) => { e.preventDefault(); scrollTo(href); }}
                    className="text-slate-500 text-sm hover:text-primary-400 transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 -translate-x-2 group-hover:translate-x-0 transition-transform" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display font-semibold text-white mb-5 text-sm tracking-wide uppercase">Services</h3>
            <ul className="space-y-3">
              {services.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    onClick={(e) => { e.preventDefault(); scrollTo(href); }}
                    className="text-slate-500 text-sm hover:text-primary-400 transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 -translate-x-2 group-hover:translate-x-0 transition-transform" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display font-semibold text-white mb-5 text-sm tracking-wide uppercase">Get In Touch</h3>
            <ul className="space-y-4">
              <li>
                <a href="mailto:shashikant854503@gmail.com" className="flex items-center gap-3 text-slate-500 text-sm hover:text-primary-400 transition-colors duration-200 group">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-500/20 transition-colors">
                    <Mail size={14} className="text-blue-400" />
                  </div>
                  shashikant854503@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+918591396027" className="flex items-center gap-3 text-slate-500 text-sm hover:text-primary-400 transition-colors duration-200 group">
                  <div className="w-8 h-8 rounded-lg bg-green-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-green-500/20 transition-colors">
                    <Phone size={14} className="text-green-400" />
                  </div>
                  +91 58913 96027
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/918591396027"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-slate-500 text-sm hover:text-green-400 transition-colors duration-200 group"
                >
                  <div className="w-8 h-8 rounded-lg bg-green-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-green-500/20 transition-colors">
                    <MessageCircle size={14} className="text-green-400" />
                  </div>
                  WhatsApp Us
                </a>
              </li>
            </ul>

            {/* Newsletter / CTA */}
            <div className="mt-6 glass rounded-xl p-4">
              <div className="text-xs text-slate-400 mb-3 font-medium">Get a free website audit</div>
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); scrollTo('#contact'); }}
                className="block w-full text-center text-xs py-2.5 px-4 rounded-lg bg-primary-600 hover:bg-primary-500 text-white font-semibold transition-all duration-200 hover:shadow-glow-sm"
              >
                Request Free Audit →
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-600 text-xs">
            © {new Date().getFullYear()} Akash Web Studio. All rights reserved.
          </p>
          <p className="text-slate-600 text-xs flex items-center gap-1">
            Made with <Heart size={11} className="text-rose-500 fill-rose-500 mx-1" /> in India
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-slate-600 text-xs hover:text-slate-400 transition-colors">Privacy Policy</a>
            <a href="#" className="text-slate-600 text-xs hover:text-slate-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
