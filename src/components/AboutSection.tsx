'use client';

import { motion } from 'framer-motion';
import { Zap, Package, Users, Headset, Shield, TrendingUp } from 'lucide-react';
import { BUSINESS_INFO } from '@/lib/business';

const HIGHLIGHTS = [
  {
    icon: Package,
    title: 'Wide Product Selection',
    description: 'From decorative lighting to industrial motors — we stock a comprehensive range of electrical products for all segments.',
  },
  {
    icon: Shield,
    title: 'Genuine Branded Products',
    description: 'We supply authentic products from reputed brands. No counterfeit or substandard goods.',
  },
  {
    icon: TrendingUp,
    title: 'Retail & Wholesale Supply',
    description: 'Whether you need a single switch or bulk cable for a construction project — we serve all quantity requirements.',
  },
  {
    icon: Zap,
    title: 'Industrial Electrical Solutions',
    description: 'We supply to factories, plants, contractors and construction companies with competitive bulk pricing.',
  },
  {
    icon: Users,
    title: 'Expert Customer Support',
    description: 'Our team assists with product selection, technical specifications and finding the right solution for your project.',
  },
  {
    icon: Headset,
    title: 'After-Sales Assistance',
    description: 'We stand behind what we sell. Our team is available to help with any product-related queries post-purchase.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-28 relative overflow-hidden bg-[#f4f7f5]">
      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-[#2c6040] via-[#e9c43f] to-[#2c6040] opacity-70" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#2c6040]/20 bg-white text-[#2c6040] text-xs font-bold uppercase tracking-widest mb-6">
              About Prakash
            </span>

            <h2 className="text-3xl md:text-4xl xl:text-5xl font-black text-[#183825] leading-tight mb-6">
              Powering Homes,{' '}
              <span className="text-[#2c6040] underline decoration-[#e9c43f] decoration-[5px] underline-offset-8">
                Businesses
              </span>{' '}
              &amp; Industries
            </h2>

            <div className="space-y-4 text-[#4b504c] leading-relaxed">
              <p>
                <strong className="text-[#183825]">{BUSINESS_INFO.name}</strong> is a
                trusted provider of electrical products and industrial equipment at{' '}
                <strong className="text-[#1e2620]">Narol Chokdi, Ahmedabad</strong> — serving
                individual customers, electricians, contractors, builders, businesses and
                industrial facilities.
              </p>
              <p>
                We offer a comprehensive product range spanning decorative and commercial lighting,
                wiring materials, circuit protection, distribution boards, industrial motors,
                automation components and electrical tools — all from reputable brands.
              </p>
              <p>
                Our commitment is straightforward: supply genuine products, provide expert guidance
                and serve every customer — from a single homeowner to a large industrial procurement team.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-8 pt-8 border-t border-[#d7e1da]">
              {[
                { label: 'Product Categories', value: '12+' },
                { label: 'Product Range', value: '500+' },
                { label: 'Customer Segments', value: 'B2C & B2B' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl md:text-3xl font-black text-[#2c6040] mb-1">{stat.value}</div>
                  <div className="text-[#626a64] text-xs font-medium leading-tight">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Highlights Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {HIGHLIGHTS.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.08 + i * 0.06, duration: 0.45 }}
                className="group p-5 rounded-2xl border border-[#d7e1da] hover:border-[#2c6040]/40 bg-white shadow-[0_4px_16px_rgba(24,56,37,0.04)] hover:shadow-[0_14px_34px_rgba(24,56,37,0.1)] transition-all duration-300 hover:-translate-y-1"
              >
                {/* Icon */}
                <div className="inline-flex p-2.5 rounded-xl mb-3 bg-[#eaf1ec] text-[#2c6040] group-hover:bg-[#2c6040] group-hover:text-[#f2ce47] transition-colors duration-300">
                  <item.icon className="w-5 h-5" />
                </div>

                <h4 className="text-[#1e2620] font-bold text-sm mb-1.5 group-hover:text-[#2c6040] transition-colors duration-200">
                  {item.title}
                </h4>
                <p className="text-[#4b504c] text-xs leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
