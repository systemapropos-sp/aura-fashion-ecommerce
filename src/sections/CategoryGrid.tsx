import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const categories = [
  { name: 'Dresses', image: '/images/category-dresses.jpg' },
  { name: 'Outerwear', image: '/images/category-outerwear.jpg' },
  { name: 'Tops', image: '/images/category-tops.jpg' },
  { name: 'Trousers', image: '/images/category-trousers.jpg' },
  { name: 'Accessories', image: '/images/category-accessories.jpg' },
  { name: 'Evening', image: '/images/category-evening.jpg' },
];

export default function CategoryGrid() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLHeadingElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header character animation
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headerRef.current,
              start: 'top 80%',
            },
          }
        );
      }

      // Grid cells stagger
      if (gridRef.current) {
        const cells = gridRef.current.querySelectorAll('.category-cell');
        gsap.fromTo(
          cells,
          { opacity: 0, scale: 0.95 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 80%',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full py-20 md:py-28 bg-warm-ivory">
      <div className="section-container">
        <h2
          ref={headerRef}
          className="font-display text-4xl md:text-5xl lg:text-6xl text-obsidian text-center mb-12 md:mb-16"
        >
          Shop by Category
        </h2>

        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6"
        >
          {categories.map(cat => (
            <div
              key={cat.name}
              className="category-cell group relative aspect-[4/5] rounded-2xl overflow-hidden cursor-pointer"
            >
              <img
                src={cat.image}
                alt={cat.name}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-obsidian/35 group-hover:bg-obsidian/55 transition-colors duration-300" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-display text-2xl md:text-3xl text-white tracking-wide transition-transform duration-300 group-hover:-translate-y-2">
                  {cat.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
