import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, Leaf, Award, Users } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const values = [
  {
    icon: Heart,
    title: 'Made with Care',
    description: 'Every garment is crafted with meticulous attention to detail, from the first sketch to the final stitch.',
  },
  {
    icon: Leaf,
    title: 'Sustainable Materials',
    description: 'We source organic silk, Mongolian cashmere, and traceable wool from certified suppliers worldwide.',
  },
  {
    icon: Award,
    title: 'Artisan Quality',
    description: 'Our pieces are produced in family-run ateliers in Italy and Portugal, preserving traditional craftsmanship.',
  },
  {
    icon: Users,
    title: 'Community First',
    description: 'We believe in fair wages, safe working conditions, and building lasting relationships with our makers.',
  },
];

const milestones = [
  { year: '2018', event: 'Aura founded in Milan with a collection of 12 silk dresses' },
  { year: '2019', event: 'Expanded to knitwear, partnering with Mongolian cashmere herders' },
  { year: '2020', event: 'Launched sustainable initiative with 100% traceable materials' },
  { year: '2021', event: 'Opened atelier in Porto, Portugal for European production' },
  { year: '2023', event: 'Introduced accessories line with hand-finished leather goods' },
  { year: '2025', event: 'Global recognition with flagship stores in 12 countries' },
];

export default function About() {
  const heroRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);
  const milestonesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero parallax
      if (heroRef.current) {
        gsap.fromTo(
          heroRef.current.querySelector('img'),
          { y: '-8%' },
          {
            y: '8%',
            ease: 'none',
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      // Story section
      if (storyRef.current) {
        const els = storyRef.current.querySelectorAll('.animate-in');
        gsap.fromTo(
          els,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: { trigger: storyRef.current, start: 'top 75%' },
          }
        );
      }

      // Values
      if (valuesRef.current) {
        const cards = valuesRef.current.querySelectorAll('.value-card');
        gsap.fromTo(
          cards,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: valuesRef.current, start: 'top 80%' },
          }
        );
      }

      // Milestones
      if (milestonesRef.current) {
        const items = milestonesRef.current.querySelectorAll('.milestone');
        gsap.fromTo(
          items,
          { x: -30, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: { trigger: milestonesRef.current, start: 'top 80%' },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <main className="bg-void">
      {/* Hero */}
      <section ref={heroRef} className="relative h-[60vh] min-h-[400px] overflow-hidden">
        <img
          src="/images/editorial-atelier.jpg"
          alt="About Aura"
          className="w-full h-full object-cover scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-void via-void/40 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <span className="label-text text-blush block mb-4">Est. 2018</span>
            <h1 className="font-display text-5xl md:text-7xl text-white">Our Story</h1>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section ref={storyRef} className="py-20 md:py-28">
        <div className="section-container max-w-4xl mx-auto text-center">
          <h2 className="animate-in font-display text-3xl md:text-4xl text-white">
            Quiet Luxury, Loud Impact
          </h2>
          <p className="animate-in font-body text-lg text-glass-70 mt-6 leading-relaxed">
            Aura was born from a simple belief: that women deserve clothing as thoughtful and 
            multifaceted as they are. Founded in Milan in 2018, we set out to create a new 
            standard for contemporary luxury — one rooted in sustainability, artisanal 
            craftsmanship, and timeless design.
          </p>
          <p className="animate-in font-body text-lg text-glass-70 mt-4 leading-relaxed">
            Every piece in our collection tells a story of intention. From the organic silk 
            farms of Como to the cashmere herders of Mongolia, we travel the world to source 
            materials that are as beautiful as they are responsible. Our production partners 
            are family-run ateliers where traditional techniques meet modern innovation.
          </p>
          <div className="animate-in mt-10">
            <Link
              to="/contact"
              className="inline-block px-8 py-4 bg-white text-obsidian font-body text-sm font-medium tracking-wider uppercase rounded-lg hover:bg-blush transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* Values */}
      <section ref={valuesRef} className="py-20 md:py-28 bg-obsidian/30">
        <div className="section-container">
          <h2 className="font-display text-3xl md:text-4xl text-white text-center mb-12 md:mb-16">
            What We Believe
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map(value => (
              <div
                key={value.title}
                className="value-card text-center p-6 md:p-8 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-glass-20 transition-colors"
              >
                <value.icon size={32} className="text-blush mx-auto mb-4" strokeWidth={1.5} />
                <h3 className="font-display text-xl text-white mb-3">{value.title}</h3>
                <p className="font-body text-sm text-glass-70 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section ref={milestonesRef} className="py-20 md:py-28">
        <div className="section-container max-w-3xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl text-white text-center mb-12 md:mb-16">
            Our Journey
          </h2>
          <div className="space-y-0">
            {milestones.map(m => (
              <div
                key={m.year}
                className="milestone flex gap-6 md:gap-10 py-6 border-b border-white/[0.06]"
              >
                <span className="font-display text-2xl md:text-3xl text-blush w-20 md:w-24 flex-shrink-0">
                  {m.year}
                </span>
                <p className="font-body text-base text-glass-70 leading-relaxed">
                  {m.event}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
