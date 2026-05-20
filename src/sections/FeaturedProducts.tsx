import { useRef, useEffect } from 'react';
import ProductCard from '@/components/ProductCard';
import type { Product } from '@/types';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const products: Product[] = [
  { id: '01', name: 'Silk Slip Dress — Blush', price: 485, image: '/images/product-01.jpg', category: 'Dresses', description: 'Soft Italian silk with a fluid drape. Features adjustable straps and a bias cut for movement.' },
  { id: '02', name: 'Wool Wrap Coat — Camel', price: 1250, image: '/images/product-02.jpg', category: 'Outerwear', description: 'Hand-finished camel wool wrap coat with signature structured shoulders.' },
  { id: '03', name: 'Wide Leg Linen Trousers', price: 340, originalPrice: 425, image: '/images/product-03.jpg', category: 'Trousers', description: 'High-waisted wide-leg trousers in premium European linen.' },
  { id: '04', name: 'Organza Balloon Blouse', price: 395, image: '/images/product-04.jpg', category: 'Tops', description: 'Translucent blush organza blouse with dramatic balloon sleeves.' },
  { id: '05', name: 'Pleated Silk Midi Skirt', price: 420, image: '/images/product-05.jpg', category: 'Skirts', description: 'Champagne silk midi skirt with subtle pleating for graceful movement.' },
  { id: '06', name: 'Cashmere Oversized Knit', price: 680, originalPrice: 975, image: '/images/product-06.jpg', category: 'Knitwear', description: 'Mongolian cashmere oversized knit in a relaxed, cozy silhouette.' },
  { id: '07', name: 'Structured Ivory Blazer', price: 750, image: '/images/product-07.jpg', category: 'Outerwear', description: 'Single-button structured blazer in premium Italian wool blend.' },
  { id: '08', name: 'Satin Evening Clutch', price: 285, image: '/images/product-08.jpg', category: 'Accessories', description: 'Rose-gold satin evening clutch with delicate chain strap.' },
];

export default function FeaturedProducts() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title word animation
      if (titleRef.current) {
        const words = titleRef.current.querySelectorAll('.word');
        gsap.fromTo(
          words,
          { y: '100%', opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: titleRef.current,
              start: 'top 80%',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="collections"
      ref={sectionRef}
      className="w-full min-h-screen py-24 md:py-32 bg-void"
    >
      <div className="section-container">
        {/* Header */}
        <div className="mb-12 md:mb-16">
          <h2 ref={titleRef} className="overflow-hidden">
            <span className="word inline-block font-display text-4xl md:text-5xl lg:text-6xl text-white">
              Featured
            </span>
          </h2>
          <p className="font-body text-base text-ash-rose mt-3">
            This season&apos;s essential pieces
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 perspective-1000">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
