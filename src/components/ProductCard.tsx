import { useRef, useEffect } from 'react';
import { Heart } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import type { Product } from '@/types';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ProductCardProps {
  product: Product;
  variant?: 'dark' | 'light';
}

export default function ProductCard({ product, variant = 'dark' }: ProductCardProps) {
  const { addItem } = useCart();
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        card,
        {
          rotateX: 70,
          rotateY: 10,
          y: 100,
          opacity: 0,
          transformOrigin: 'center bottom',
        },
        {
          rotateX: 0,
          rotateY: 0,
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            end: 'top 35%',
            scrub: true,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  const isDark = variant === 'dark';

  return (
    <div ref={cardRef} className="perspective-1000">
      <div className="group relative aspect-[3/4] overflow-hidden rounded-xl cursor-pointer">
        {/* Image */}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-600 ease-out group-hover:scale-105"
        />

        {/* Badge */}
        {product.originalPrice && (
          <span className="absolute top-3 left-3 bg-coral text-white px-3 py-1 rounded text-[11px] font-body font-medium tracking-wider uppercase">
            -{Math.round((1 - product.price / product.originalPrice) * 100)}%
          </span>
        )}

        {/* Wishlist */}
        <button className="absolute top-3 right-3 w-9 h-9 flex items-center justify-center rounded-full bg-black/20 backdrop-blur-sm text-glass-70 hover:text-coral transition-colors">
          <Heart size={18} strokeWidth={1.5} />
        </button>

        {/* Hover Overlay */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-void/85 via-void/50 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-400 ease-out p-6">
          <h3 className={`font-body text-lg font-medium ${isDark ? 'text-white' : 'text-obsidian'}`}>
            {product.name}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="font-body text-lg font-medium text-gold font-tabular">
              ${product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span className="font-body text-sm text-ash-rose line-through font-tabular">
                ${product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
          <button
            onClick={() => addItem(product)}
            className="mt-4 px-5 py-2 bg-white text-obsidian font-body text-xs font-medium tracking-wider uppercase rounded-md hover:bg-blush transition-colors opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 delay-100"
          >
            Quick Add
          </button>
        </div>
      </div>
    </div>
  );
}
