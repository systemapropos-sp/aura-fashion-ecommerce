import { useRef, useEffect } from 'react';
import { useCart } from '@/context/CartContext';
import type { Product } from '@/types';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const newProducts: Product[] = [
  { id: 'n01', name: 'Silk Lace Camisole — Sage', price: 195, image: '/images/new-01.jpg', category: 'Tops' },
  { id: 'n02', name: 'Linen Relaxed Blazer — Terracotta', price: 580, image: '/images/new-02.jpg', category: 'Outerwear' },
  { id: 'n03', name: 'Cashmere Cardigan — Butter', price: 720, image: '/images/new-03.jpg', category: 'Knitwear' },
  { id: 'n04', name: 'Palazzo Trousers — Dusty Rose', price: 360, image: '/images/new-04.jpg', category: 'Trousers' },
  { id: 'n05', name: 'Hand-Rolled Silk Scarf — Pearl', price: 165, image: '/images/new-05.jpg', category: 'Accessories' },
  { id: 'n06', name: 'Leather Crossbody — Chocolate', price: 445, image: '/images/new-06.jpg', category: 'Accessories' },
];

export default function NewArrivals() {
  const { addItem } = useCart();
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { x: -40, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headerRef.current,
              start: 'top 85%',
            },
          }
        );
      }

      if (trackRef.current) {
        const cards = trackRef.current.querySelectorAll('.new-card');
        gsap.fromTo(
          cards,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: trackRef.current,
              start: 'top 85%',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="new-arrivals"
      ref={sectionRef}
      className="w-full py-20 md:py-28 bg-blush"
    >
      {/* Header */}
      <div ref={headerRef} className="section-container mb-10 md:mb-12">
        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-obsidian">
          New Arrivals
        </h2>
        <p className="font-body text-base text-ash-rose mt-2">
          Just landed this week
        </p>
      </div>

      {/* Horizontal Scroll Track */}
      <div
        ref={trackRef}
        className="flex gap-6 overflow-x-auto scroll-snap-x mandatory hide-scrollbar px-6 md:px-20 pb-4"
      >
        {newProducts.map(product => (
          <div
            key={product.id}
            className="new-card flex-shrink-0 w-[280px] md:w-[320px] scroll-snap-align-start group"
          >
            <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-warm-ivory">
              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <button
                onClick={() => addItem(product)}
                className="absolute bottom-4 left-4 right-4 py-3 bg-obsidian text-white font-body text-xs font-medium tracking-wider uppercase rounded-lg opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
              >
                Quick Add
              </button>
            </div>
            <div className="mt-4">
              <h3 className="font-body text-base font-medium text-obsidian">
                {product.name}
              </h3>
              <p className="font-body text-base font-medium text-obsidian mt-1 font-tabular">
                ${product.price.toLocaleString()}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
