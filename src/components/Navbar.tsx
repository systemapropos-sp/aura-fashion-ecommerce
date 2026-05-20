import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, ShoppingBag, Menu, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function Navbar() {
  const { totalItems, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { label: 'Collections', href: '/#collections' },
    { label: 'New Arrivals', href: '/#new-arrivals' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Payment', href: '/payment' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled || !isHome
            ? 'liquid-glass-dark'
            : 'bg-transparent'
        }`}
      >
        <div className="section-container flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link
            to="/"
            className="font-body text-sm font-medium tracking-[0.25em] text-white uppercase z-10"
          >
            AURA
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map(link =>
              link.href.startsWith('/#') ? (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={e => {
                    if (!isHome) return;
                    e.preventDefault();
                    const id = link.href.replace('/#', '');
                    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="relative font-body text-xs font-medium tracking-[0.1em] uppercase text-glass-70 hover:text-white transition-colors duration-300 group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-full h-px bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </a>
              ) : (
                <Link
                  key={link.label}
                  to={link.href}
                  className="relative font-body text-xs font-medium tracking-[0.1em] uppercase text-glass-70 hover:text-white transition-colors duration-300 group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-full h-px bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </Link>
              )
            )}
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-4 md:gap-6 z-10">
            <button className="text-glass-70 hover:text-white transition-colors">
              <Search size={20} strokeWidth={1.5} />
            </button>
            <button
              onClick={openCart}
              className="relative text-white font-body text-xs font-medium tracking-[0.1em] uppercase flex items-center gap-2"
            >
              <ShoppingBag size={20} strokeWidth={1.5} />
              <span className="hidden md:inline">Cart</span>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 md:right-8 w-5 h-5 bg-coral text-white text-[10px] font-medium rounded-full flex items-center justify-center animate-bounce">
                  {totalItems}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-glass-70 hover:text-white transition-colors"
            >
              {mobileMenuOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="absolute inset-0 bg-void/95 backdrop-blur-lg" onClick={() => setMobileMenuOpen(false)} />
        <div className="relative h-full flex flex-col items-center justify-center gap-8">
          {navLinks.map((link, i) =>
            link.href.startsWith('/#') ? (
              <a
                key={link.label}
                href={isHome ? link.href : '/' + link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-display text-2xl text-white hover:text-blush transition-colors"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.label}
                to={link.href}
                className="font-display text-2xl text-white hover:text-blush transition-colors"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                {link.label}
              </Link>
            )
          )}
        </div>
      </div>
    </>
  );
}
