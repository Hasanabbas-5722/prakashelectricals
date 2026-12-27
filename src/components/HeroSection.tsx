'use client';

import { useRef } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Zap, Shield, Package, Headset, ArrowDown,
  ChevronRight, MapPin
} from 'lucide-react';
import { BUSINESS_INFO } from '@/lib/business';

// Dynamic import for 3D scene (SSR disabled)
const Hero3DShowroom = dynamic(() => import('@/components/Hero3DShowroom'), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 bg-gradient-to-br from-white via-[#f4f7f5] to-[#e4ede7]">
      <div className="absolute inset-0 grid-overlay opacity-70" />
    </div>
  ),
});

const TRUST_INDICATORS = [
  { icon: Shield, label: 'Genuine Products', desc: 'Authentic branded items' },
  { icon: Package, label: 'Wholesale & Retail', desc: 'All quantities welcome' },
  { icon: Zap, label: 'Industrial Solutions', desc: 'Complete plant supply' },
  { icon: Headset, label: 'Expert Support', desc: 'Technical assistance' },
];

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.6], [0, 80]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-[#f4f7f5]"
    >
      {/* 3D Background */}
      <Hero3DShowroom />

      {/* Clean light card-facet overlay for crisp text legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-transparent pointer-events-none z-10" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#f4f7f5] via-transparent to-white/40 pointer-events-none z-10" />

      {/* Content */}
      <motion.div
        style={{ opacity, y }}
        className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-28 pb-24"
      >
        <div className="max-w-2xl xl:max-w-3xl">
          {/* Location / Brand Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#2c6040]/20 bg-white/90 shadow-sm mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#e9c43f] ring-2 ring-[#2c6040]/30 animate-pulse" />
            <span className="text-[#2c6040] text-xs font-bold uppercase tracking-widest">
              Prakash Electrical & Industrial Supplies
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-black text-[#183825] leading-[1.06] tracking-tight mb-6"
          >
            Complete{' '}
            <span className="text-[#2c6040] underline decoration-[#e9c43f] decoration-[6px] underline-offset-8">
              Electrical
            </span>{' '}
            &amp;{' '}
            <br className="hidden sm:block" />
            Industrial Supply{' '}
            <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2c6040] via-[#1f4a30] to-[#3b7b53]">
              Under One Roof
            </span>
          </motion.h1>

          {/* Supporting text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="text-[#4b504c] text-lg md:text-xl leading-relaxed mb-5 max-w-xl font-medium"
          >
            Explore premium lighting, electrical products and industrial supplies
            for homes, businesses and industries.
          </motion.p>

          {/* Address chip from visiting card */}
          <motion.a
            href={BUSINESS_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42 }}
            className="inline-flex items-center gap-2 text-sm text-[#4b504c] hover:text-[#2c6040] mb-8 transition-colors group"
          >
            <MapPin className="w-4 h-4 text-[#2c6040] flex-shrink-0 group-hover:scale-110 transition-transform" />
            <span className="font-medium">{BUSINESS_INFO.addressFull}</span>
          </motion.a>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="flex flex-wrap gap-4 mb-10"
          >
            <Link
              href="/products"
              className="group flex items-center gap-2 px-7 py-3.5 bg-[#2c6040] text-white font-bold rounded-xl text-base hover:bg-[#1f4a30] transition-all duration-300 shadow-[0_10px_28px_rgba(44,96,64,0.28)] hover:-translate-y-0.5"
            >
              Explore Products
              <ChevronRight className="w-4 h-4 text-[#f2ce47] group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/#contact"
              className="flex items-center gap-2 px-7 py-3.5 bg-[#e9c43f] hover:bg-[#f2ce47] text-[#183825] font-bold rounded-xl text-base shadow-[0_8px_22px_rgba(233,196,63,0.3)] transition-all duration-300 hover:-translate-y-0.5"
            >
              Request a Quote
            </Link>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-3"
          >
            {TRUST_INDICATORS.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 + i * 0.08 }}
                className="flex items-center gap-3 bg-white/95 backdrop-blur-md border border-[#2c6040]/15 shadow-[0_6px_20px_rgba(24,56,37,0.07)] rounded-xl px-3.5 py-3 group hover:border-[#2c6040]/40 hover:shadow-[0_10px_26px_rgba(24,56,37,0.12)] transition-all duration-300"
              >
                <div className="p-2 rounded-lg bg-[#eaf1ec] group-hover:bg-[#2c6040] transition-colors flex-shrink-0">
                  <item.icon className="w-4 h-4 text-[#2c6040] group-hover:text-[#f2ce47] transition-colors" />
                </div>
                <div>
                  <div className="text-[#183825] text-xs font-bold leading-tight">{item.label}</div>
                  <div className="text-[#4b504c] text-[10px] leading-tight mt-0.5">{item.desc}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        style={{ opacity }}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-1 pointer-events-none"
      >
        <span className="text-[#4b504c] text-[10px] font-bold uppercase tracking-widest">
          Scroll to explore
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-4 h-4 text-[#2c6040]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
