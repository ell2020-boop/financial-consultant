import React, { useState } from 'react';
import { ArrowRight, ArrowUp, CheckCircle2, MapPin } from 'lucide-react';
import { BUSINESS_INFO, PageRoute } from '../data/teoarisData';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [message, setMessage] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      setMessage('Please enter a valid work or personal email address.');
      return;
    }
    setStatus('success');
    setMessage('Thank you. You are subscribed to Teoaris Consulting insights.');
    setEmail('');
  };

  return (
    <footer className="w-full bg-[#EFE9DC] border-t border-[#DDD5C5] text-[#14120F]">
      <div className="max-w-7xl mx-auto px-6 md:px-10 pt-16 pb-10">
        {/* Top Advisory Callout + 4-Column Architectural Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-[#C9BFA9]">
          {/* Left Callout Column */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#A67C2E] font-medium">
                Private Advisory Desk
              </span>
              <h3 className="mt-3 font-display text-4xl md:text-5xl font-light tracking-tight text-[#14120F] text-balance">
                Let Us Partner <span className="italic">With You</span>
              </h3>
              <p className="mt-4 text-sm text-[#5E584F] font-light leading-relaxed max-w-sm">
                Strategy formulation, business transformation, and executive leadership advisory for ambitious institutions across Nigeria and Africa.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/contact-us')}
                className="mt-7 teoaris-btn-primary cursor-pointer"
              >
                <span>Book Consultation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right Multi-Column Directory */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Visit Us */}
            <div>
              <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#8A8175]">
                Ogba Office
              </h4>
              <p className="mt-4 text-sm font-light leading-relaxed text-[#14120F]">
                {BUSINESS_INFO.addressLine1}
                <br />
                {BUSINESS_INFO.addressLine2}
              </p>
              <p className="mt-3 text-sm font-mono text-[#14120F] tabular-nums">
                {BUSINESS_INFO.phones[0]}
                <br />
                {BUSINESS_INFO.phones[1]}
              </p>
              <a
                href={BUSINESS_INFO.mapsShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-xs text-[#A67C2E] hover:text-[#14120F] font-medium underline underline-offset-4 transition-colors"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Get Directions</span>
              </a>
            </div>

            {/* Working Hours */}
            <div>
              <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#8A8175]">
                Working Hours
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm font-light text-[#5E584F]">
                {BUSINESS_INFO.workingHours.map((item) => (
                  <li key={item.days}>
                    <span className="block font-medium text-[#14120F] text-xs uppercase tracking-wide">
                      {item.days}
                    </span>
                    <span className="font-mono text-xs text-[#5E584F] tabular-nums">
                      {item.hours}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#8A8175]">
                Navigation
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm font-light">
                {[
                  { label: 'Home', route: '/' as PageRoute },
                  { label: 'About Us', route: '/about-us' as PageRoute },
                  { label: 'Case Studies', route: '/case-studies' as PageRoute },
                  { label: 'Capabilities', route: '/services' as PageRoute },
                  { label: 'Contact', route: '/contact-us' as PageRoute },
                ].map((link) => (
                  <li key={link.route}>
                    <button
                      type="button"
                      onClick={() => onNavigate(link.route)}
                      className="text-[#14120F] hover:text-[#A67C2E] transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#8A8175]">
                Strategy Briefs
              </h4>
              <p className="mt-4 text-xs font-light leading-relaxed text-[#5E584F]">
                Receive quarterly notes on corporate strategy, transformation, and organizational governance.
              </p>
              <form onSubmit={handleSubscribe} noValidate className="mt-4">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email Address
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="Enter email address"
                  className="teoaris-underline-input text-sm"
                />
                <button
                  type="submit"
                  className="mt-4 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest font-medium text-[#14120F] hover:text-[#A67C2E] transition-colors cursor-pointer"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                {status === 'error' && (
                  <p className="mt-2 text-xs text-red-700">{message}</p>
                )}
                {status === 'success' && (
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#A67C2E]">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{message}</span>
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Back to Top Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5E584F]">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
            <span>© 2026 {BUSINESS_INFO.name}. All rights reserved.</span>
            <span aria-hidden="true">·</span>
            <span>Business Management Consultancy</span>
            <span aria-hidden="true">·</span>
            <a
              href={`mailto:${BUSINESS_INFO.email}`}
              className="hover:text-[#14120F] transition-colors"
            >
              {BUSINESS_INFO.email}
            </a>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="flex items-center gap-2 text-[#5E584F] hover:text-[#14120F] transition-colors cursor-pointer"
          >
            <span className="uppercase tracking-widest font-mono text-[11px]">
              Back to top
            </span>
            <ArrowUp className="w-3.5 h-3.5 text-[#A67C2E]" />
          </button>
        </div>
      </div>
    </footer>
  );
}
