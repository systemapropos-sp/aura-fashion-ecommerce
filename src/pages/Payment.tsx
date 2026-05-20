import { useRef, useEffect } from 'react';
import {
  CreditCard,
  ShieldCheck,
  Truck,
  RotateCcw,
  Lock,
  Globe,
  Smartphone,
  Wallet,
  ChevronRight,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const paymentMethods = [
  {
    icon: CreditCard,
    name: 'Credit & Debit Cards',
    description: 'We accept Visa, Mastercard, American Express, and Discover. All card transactions are processed through secure, PCI-compliant payment gateways.',
    details: ['Visa', 'Mastercard', 'American Express', 'Discover', 'JCB'],
  },
  {
    icon: Globe,
    name: 'PayPal',
    description: 'Pay securely using your PayPal account. No need to enter your card details — simply log in and confirm your payment.',
    details: ['PayPal Balance', 'PayPal Credit', 'Pay in 4 installments'],
  },
  {
    icon: Smartphone,
    name: 'Apple Pay & Google Pay',
    description: 'Enjoy fast, contactless checkout on supported devices. Your card details are never stored or shared with us.',
    details: ['Apple Pay (iOS & Safari)', 'Google Pay (Android & Chrome)'],
  },
  {
    icon: Wallet,
    name: 'Buy Now, Pay Later',
    description: 'Split your purchase into interest-free installments with Klarna or Afterpay. Available on orders over $100.',
    details: ['Klarna — Pay in 4', 'Afterpay — Pay in 4', 'Affirm — Pay over time'],
  },
];

const guarantees = [
  {
    icon: ShieldCheck,
    title: 'Secure Checkout',
    description: '256-bit SSL encryption protects every transaction. Your payment data is never stored on our servers.',
  },
  {
    icon: Truck,
    title: 'Free Shipping',
    description: 'Complimentary worldwide shipping on all orders over $500. Express delivery available at checkout.',
  },
  {
    icon: RotateCcw,
    title: 'Easy Returns',
    description: '30-day hassle-free returns on all unworn items with original tags. Free return shipping included.',
  },
  {
    icon: Lock,
    title: 'Fraud Protection',
    description: 'Advanced fraud detection systems monitor every transaction to keep your account safe.',
  },
];

const shippingRates = [
  { region: 'Domestic (US)', standard: 'Free over $500', express: '$25 (2-3 days)', timeframe: '5-7 business days' },
  { region: 'Europe', standard: 'Free over $750', express: '€35 (3-5 days)', timeframe: '7-10 business days' },
  { region: 'Asia Pacific', standard: 'Free over $1,000', express: '$45 (4-6 days)', timeframe: '10-14 business days' },
  { region: 'Rest of World', standard: 'Calculated at checkout', express: 'Available', timeframe: '10-21 business days' },
];

export default function Payment() {
  const methodsRef = useRef<HTMLDivElement>(null);
  const guaranteesRef = useRef<HTMLDivElement>(null);
  const shippingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      [methodsRef, guaranteesRef, shippingRef].forEach(ref => {
        if (ref.current) {
          const items = ref.current.querySelectorAll('.animate-item');
          gsap.fromTo(
            items,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.1,
              ease: 'power3.out',
              scrollTrigger: { trigger: ref.current, start: 'top 80%' },
            }
          );
        }
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <main className="bg-void pt-20">
      {/* Header */}
      <section className="py-16 md:py-24 text-center">
        <div className="section-container">
          <span className="label-text text-blush block mb-4">Secure & Flexible</span>
          <h1 className="font-display text-5xl md:text-6xl text-white">Payment Methods</h1>
          <p className="font-body text-lg text-glass-70 mt-4 max-w-2xl mx-auto leading-relaxed">
            We offer a range of secure payment options to make your shopping experience 
            as seamless as possible. All transactions are encrypted and protected.
          </p>
        </div>
      </section>

      {/* Payment Methods */}
      <section ref={methodsRef} className="py-16 md:py-20">
        <div className="section-container max-w-5xl mx-auto">
          <h2 className="animate-item font-display text-3xl text-white text-center mb-12">
            Accepted Payment Methods
          </h2>
          <div className="space-y-6">
            {paymentMethods.map(method => (
              <div
                key={method.name}
                className="animate-item p-6 md:p-8 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-glass-20 transition-colors"
              >
                <div className="flex flex-col md:flex-row md:items-start gap-5">
                  <div className="w-12 h-12 rounded-lg bg-blush/10 flex items-center justify-center flex-shrink-0">
                    <method.icon size={24} className="text-blush" strokeWidth={1.5} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-xl text-white mb-2">{method.name}</h3>
                    <p className="font-body text-sm text-glass-70 leading-relaxed mb-4">
                      {method.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {method.details.map(d => (
                        <span
                          key={d}
                          className="px-3 py-1.5 bg-white/[0.05] border border-white/[0.08] rounded-md font-body text-xs text-glass-70"
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guarantees */}
      <section ref={guaranteesRef} className="py-16 md:py-20 bg-obsidian/30">
        <div className="section-container">
          <h2 className="animate-item font-display text-3xl text-white text-center mb-12">
            Our Guarantees
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {guarantees.map(g => (
              <div
                key={g.title}
                className="animate-item p-6 rounded-xl bg-white/[0.03] border border-white/[0.06] text-center"
              >
                <g.icon size={32} className="text-blush mx-auto mb-4" strokeWidth={1.5} />
                <h3 className="font-display text-lg text-white mb-2">{g.title}</h3>
                <p className="font-body text-sm text-glass-70 leading-relaxed">
                  {g.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shipping Rates */}
      <section ref={shippingRef} className="py-16 md:py-20">
        <div className="section-container max-w-4xl mx-auto">
          <h2 className="animate-item font-display text-3xl text-white text-center mb-12">
            Shipping Information
          </h2>
          <div className="animate-item overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/[0.12]">
                  <th className="text-left py-4 px-4 font-body text-xs font-medium tracking-wider uppercase text-glass-70">
                    Region
                  </th>
                  <th className="text-left py-4 px-4 font-body text-xs font-medium tracking-wider uppercase text-glass-70">
                    Standard Shipping
                  </th>
                  <th className="text-left py-4 px-4 font-body text-xs font-medium tracking-wider uppercase text-glass-70">
                    Express Shipping
                  </th>
                  <th className="text-left py-4 px-4 font-body text-xs font-medium tracking-wider uppercase text-glass-70">
                    Timeframe
                  </th>
                </tr>
              </thead>
              <tbody>
                {shippingRates.map(rate => (
                  <tr
                    key={rate.region}
                    className="border-b border-white/[0.06] hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="py-4 px-4 font-body text-sm text-white">{rate.region}</td>
                    <td className="py-4 px-4 font-body text-sm text-glass-70">{rate.standard}</td>
                    <td className="py-4 px-4 font-body text-sm text-glass-70">{rate.express}</td>
                    <td className="py-4 px-4 font-body text-sm text-glass-70">{rate.timeframe}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="animate-item mt-10 p-6 rounded-xl bg-blush/10 border border-blush/20">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <Truck size={28} className="text-blush flex-shrink-0" strokeWidth={1.5} />
              <div className="flex-1">
                <p className="font-body text-sm text-white">
                  All orders include complimentary gift packaging and a handwritten note option at checkout.
                </p>
              </div>
              <ChevronRight size={20} className="text-blush hidden sm:block" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
