import { Link } from 'react-router-dom';
import { Instagram, Twitter, Facebook, CreditCard } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-void">
      {/* Newsletter */}
      <div className="border-t border-white/[0.08]">
        <div className="section-container py-16 md:py-20">
          <div className="grid md:grid-cols-2 gap-10 md:gap-12 items-center">
            <div>
              <h3 className="font-display text-2xl md:text-3xl text-white">
                Join the Inner Circle
              </h3>
              <p className="font-body text-[15px] text-glass-70 mt-3 leading-relaxed">
                Early access to collections, exclusive offers, and stories from the atelier.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-5 py-4 bg-transparent border border-glass-20 rounded-lg text-white font-body placeholder:text-ash-rose focus:border-white focus:outline-none transition-colors"
              />
              <button className="px-8 py-4 bg-white text-obsidian font-body text-sm font-medium tracking-wider uppercase rounded-lg hover:bg-blush transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Links */}
      <div className="section-container py-16 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <span className="font-body text-base font-medium tracking-[0.25em] text-white uppercase">
              AURA
            </span>
            <p className="font-body text-sm text-ash-rose mt-3 leading-relaxed">
              Quiet luxury for the modern woman.
            </p>
            <div className="flex items-center gap-3 mt-6">
              <CreditCard size={32} className="text-glass-50" />
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="text-glass-50">
                <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M10 16C10 12.686 12.686 10 16 10" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M16 22C19.314 22 22 19.314 22 16" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="text-glass-50">
                <rect x="4" y="10" width="24" height="12" rx="2" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M4 14H28" stroke="currentColor" strokeWidth="1"/>
              </svg>
              <span className="font-body text-xs text-glass-50 font-medium">PayPal</span>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="label-text text-white mb-4">Shop</h4>
            <ul className="space-y-3">
              {['New Arrivals', 'Dresses', 'Outerwear', 'Accessories', 'Sale'].map(item => (
                <li key={item}>
                  <Link
                    to="/"
                    className="font-body text-sm text-glass-70 hover:text-white transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h4 className="label-text text-white mb-4">Customer Care</h4>
            <ul className="space-y-3">
              {['Shipping & Returns', 'Size Guide', 'Care Instructions', 'FAQ', 'Contact Us'].map(item => (
                <li key={item}>
                  <Link
                    to={item === 'Contact Us' ? '/contact' : '/payment'}
                    className="font-body text-sm text-glass-70 hover:text-white transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="label-text text-white mb-4">Connect</h4>
            <ul className="space-y-3">
              {['Instagram', 'Pinterest', 'Newsletter'].map(item => (
                <li key={item}>
                  <a
                    href="#"
                    className="font-body text-sm text-glass-70 hover:text-white transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-4 mt-5">
              <Instagram size={20} className="text-glass-50 hover:text-white transition-colors cursor-pointer" />
              <Twitter size={20} className="text-glass-50 hover:text-white transition-colors cursor-pointer" />
              <Facebook size={20} className="text-glass-50 hover:text-white transition-colors cursor-pointer" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/[0.08]">
        <div className="section-container py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-ash-rose">
            &copy; 2025 Aura. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="font-body text-xs text-ash-rose hover:text-white transition-colors">
              Privacy Policy
            </a>
            <span className="text-ash-rose/40">&middot;</span>
            <a href="#" className="font-body text-xs text-ash-rose hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
