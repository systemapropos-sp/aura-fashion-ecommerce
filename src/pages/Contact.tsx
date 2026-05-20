import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Send, Instagram, Twitter, Facebook } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const formRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (formRef.current) {
        gsap.fromTo(
          formRef.current.querySelectorAll('.form-field'),
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: formRef.current, start: 'top 80%' },
          }
        );
      }
      if (infoRef.current) {
        gsap.fromTo(
          infoRef.current.querySelectorAll('.info-card'),
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: infoRef.current, start: 'top 80%' },
          }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <main className="bg-void pt-20">
      {/* Header */}
      <section className="py-16 md:py-24 text-center">
        <div className="section-container">
          <span className="label-text text-blush block mb-4">We&apos;d Love to Hear From You</span>
          <h1 className="font-display text-5xl md:text-6xl text-white">Contact Us</h1>
          <p className="font-body text-lg text-glass-70 mt-4 max-w-2xl mx-auto leading-relaxed">
            Whether you have a question about our collections, need styling advice, 
            or want to learn more about our sustainability practices, our team is here to help.
          </p>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="py-16 md:py-20">
        <div className="section-container">
          <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-16">
            {/* Left - Info */}
            <div ref={infoRef} className="space-y-6">
              <div className="info-card p-6 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <MapPin size={24} className="text-blush mb-3" strokeWidth={1.5} />
                <h3 className="font-display text-lg text-white mb-1">Visit Our Atelier</h3>
                <p className="font-body text-sm text-glass-70 leading-relaxed">
                  Via della Spiga, 26<br />
                  20121 Milan, Italy
                </p>
              </div>

              <div className="info-card p-6 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <Phone size={24} className="text-blush mb-3" strokeWidth={1.5} />
                <h3 className="font-display text-lg text-white mb-1">Call Us</h3>
                <p className="font-body text-sm text-glass-70 leading-relaxed">
                  +39 02 7600 1234
                </p>
              </div>

              <div className="info-card p-6 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <Mail size={24} className="text-blush mb-3" strokeWidth={1.5} />
                <h3 className="font-display text-lg text-white mb-1">Email</h3>
                <p className="font-body text-sm text-glass-70 leading-relaxed">
                  hello@aura-fashion.com
                </p>
              </div>

              <div className="info-card p-6 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <Clock size={24} className="text-blush mb-3" strokeWidth={1.5} />
                <h3 className="font-display text-lg text-white mb-1">Opening Hours</h3>
                <p className="font-body text-sm text-glass-70 leading-relaxed">
                  Mon – Sat: 10:00 – 19:00<br />
                  Sunday: Closed
                </p>
              </div>

              <div className="pt-4">
                <p className="label-text text-white mb-4">Follow Us</p>
                <div className="flex items-center gap-4">
                  <Instagram size={22} className="text-glass-50 hover:text-white transition-colors cursor-pointer" />
                  <Twitter size={22} className="text-glass-50 hover:text-white transition-colors cursor-pointer" />
                  <Facebook size={22} className="text-glass-50 hover:text-white transition-colors cursor-pointer" />
                </div>
              </div>
            </div>

            {/* Right - Form */}
            <div ref={formRef} className="liquid-glass rounded-2xl p-8 md:p-10">
              <h2 className="font-display text-2xl text-white mb-6">Send a Message</h2>

              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-blush/20 flex items-center justify-center mx-auto mb-4">
                    <Send size={28} className="text-blush" />
                  </div>
                  <h3 className="font-display text-xl text-white mb-2">Message Sent!</h3>
                  <p className="font-body text-sm text-glass-70">
                    Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="form-field">
                    <label className="label-text text-glass-70 block mb-2">Your Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3.5 bg-transparent border border-glass-20 rounded-lg text-white font-body placeholder:text-ash-rose focus:border-white focus:outline-none transition-colors"
                      placeholder="Jane Doe"
                    />
                  </div>
                  <div className="form-field">
                    <label className="label-text text-glass-70 block mb-2">Email Address</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3.5 bg-transparent border border-glass-20 rounded-lg text-white font-body placeholder:text-ash-rose focus:border-white focus:outline-none transition-colors"
                      placeholder="jane@example.com"
                    />
                  </div>
                  <div className="form-field">
                    <label className="label-text text-glass-70 block mb-2">Subject</label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={e => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3.5 bg-transparent border border-glass-20 rounded-lg text-white font-body placeholder:text-ash-rose focus:border-white focus:outline-none transition-colors"
                      placeholder="Order Inquiry"
                    />
                  </div>
                  <div className="form-field">
                    <label className="label-text text-glass-70 block mb-2">Message</label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3.5 bg-transparent border border-glass-20 rounded-lg text-white font-body placeholder:text-ash-rose focus:border-white focus:outline-none transition-colors resize-none"
                      placeholder="How can we help you?"
                    />
                  </div>
                  <button
                    type="submit"
                    className="form-field w-full py-4 bg-white text-obsidian font-body text-sm font-medium tracking-wider uppercase rounded-lg hover:bg-blush transition-colors flex items-center justify-center gap-2"
                  >
                    <Send size={16} />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="py-16 md:py-20">
        <div className="section-container">
          <div className="aspect-[21/9] rounded-2xl overflow-hidden bg-obsidian/30 border border-white/[0.06] relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <MapPin size={40} className="text-blush mx-auto mb-3" strokeWidth={1.5} />
                <p className="font-display text-xl text-white">Aura Atelier</p>
                <p className="font-body text-sm text-glass-70 mt-1">Via della Spiga, 26 — Milan, Italy</p>
                <Link
                  to="https://maps.google.com"
                  target="_blank"
                  className="inline-block mt-4 px-6 py-3 border border-glass-20 text-white font-body text-xs font-medium tracking-wider uppercase rounded-lg hover:bg-glass-10 transition-colors"
                >
                  View on Google Maps
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
