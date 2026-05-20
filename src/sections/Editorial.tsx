import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Editorial() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax on image
      if (imageRef.current && sectionRef.current) {
        gsap.fromTo(
          imageRef.current,
          { y: '-5%' },
          {
            y: '5%',
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      // Stagger text content
      if (contentRef.current) {
        const children = contentRef.current.querySelectorAll('.animate-in');
        gsap.fromTo(
          children,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: contentRef.current,
              start: 'top 75%',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full py-24 md:py-32 bg-void overflow-hidden">
      <div className="section-container">
        <div className="grid md:grid-cols-[55%_45%] gap-10 md:gap-12 items-center">
          {/* Left - Image */}
          <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
            <img
              ref={imageRef}
              src="/images/editorial-atelier.jpg"
              alt="The Atelier"
              loading="lazy"
              className="w-full h-full object-cover scale-[1.15]"
            />
          </div>

          {/* Right - Text */}
          <div ref={contentRef} className="md:pl-4">
            <span
              className="animate-in label-text text-blush block"
              style={{ letterSpacing: '0.15em' }}
            >
              The Atelier
            </span>
            <h2 className="animate-in font-display text-3xl md:text-4xl lg:text-5xl text-white mt-4 leading-tight">
              Crafted with Intention
            </h2>
            <p className="animate-in font-body text-base text-glass-70 mt-6 leading-relaxed">
              Each piece in our collection is designed in-house and produced in limited quantities. 
              We work exclusively with family-run ateliers in Italy and Portugal, ensuring every stitch 
              meets our standard of quiet luxury. Our materials — organic silk, Mongolian cashmere, 
              and traceable wool — are sourced with both beauty and responsibility in mind.
            </p>
            <Link
              to="/about"
              className="animate-in inline-block mt-8 text-white font-body text-sm font-medium border-b border-glass-20 pb-1 hover:border-white transition-colors"
            >
              Our Story &rarr;
            </Link>
            <div className="animate-in mt-10 w-16 h-px bg-gradient-to-r from-blush to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
