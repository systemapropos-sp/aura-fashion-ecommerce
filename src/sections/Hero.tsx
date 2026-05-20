import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';

export default function Hero() {
  const panelRef = useRef<HTMLDivElement>(null);
  const tagRef = useRef<HTMLSpanElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 });

    tl.fromTo(
      panelRef.current,
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
    )
      .fromTo(
        tagRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
        '-=0.6'
      )
      .fromTo(
        titleRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
        '-=0.4'
      )
      .fromTo(
        descRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
        '-=0.4'
      )
      .fromTo(
        ctaRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
        '-=0.3'
      );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Background Image */}
      <img
        src="/images/hero-collection.jpg"
        alt="SS25 Collection"
        className="absolute inset-0 w-full h-full object-cover object-[center_25%]"
      />

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to top, rgba(11,12,16,0.55) 0%, rgba(11,12,16,0.2) 40%, transparent 70%)',
        }}
      />

      {/* Floating Panel */}
      <div
        ref={panelRef}
        className="absolute left-[5vw] bottom-[8vh] w-[90vw] max-w-[420px] z-20 liquid-glass rounded-2xl p-8 md:p-10"
      >
        <span
          ref={tagRef}
          className="label-text text-blush block"
          style={{ letterSpacing: '0.15em' }}
        >
          Spring / Summer 2025
        </span>
        <h1
          ref={titleRef}
          className="font-display text-3xl md:text-4xl text-white mt-4 leading-tight"
        >
          The Soft Collection
        </h1>
        <p
          ref={descRef}
          className="font-body text-[15px] font-light text-glass-70 mt-3 leading-relaxed"
        >
          Silk organza dresses, unstructured tailoring, and translucent layers in blush and ivory.
        </p>
        <div ref={ctaRef} className="flex flex-wrap gap-3 mt-8">
          <Link
            to="/#collections"
            onClick={e => {
              e.preventDefault();
              document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-8 py-3.5 bg-white text-obsidian font-body text-[13px] font-medium tracking-wider uppercase rounded-lg hover:bg-blush transition-colors"
          >
            Shop Now
          </Link>
          <Link
            to="/about"
            className="px-8 py-3.5 border border-glass-20 text-white font-body text-[13px] font-medium tracking-wider uppercase rounded-lg hover:bg-glass-10 transition-colors"
          >
            View Lookbook
          </Link>
        </div>
      </div>
    </section>
  );
}
