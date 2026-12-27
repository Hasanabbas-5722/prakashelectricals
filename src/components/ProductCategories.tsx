'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '@/data/products';

const ICON_MAP: Record<string, string> = {
  'decorative-lighting': '💡',
  'led-lights': '🔆',
  'ceiling-lights': '✨',
  'outdoor-lights': '🌟',
  'wires-cables': '🔌',
  'switches-sockets': '🔲',
  'mcb-protection': '⚡',
  'distribution-boards': '🗄️',
  'industrial-motors': '⚙️',
  'electrical-tools': '🔧',
  'industrial-automation': '🤖',
  'accessories': '🔩',
};

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' as const } },
};

export default function ProductCategories() {
  return (
    <section id="categories" className="py-20 md:py-28 relative overflow-hidden bg-white card-facet-bg">
      <div className="absolute inset-0 grid-overlay opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#2c6040]/20 bg-[#eaf1ec] text-[#2c6040] text-xs font-bold uppercase tracking-widest mb-4">
            Browse by Category
          </span>
          <h2 className="text-3xl md:text-4xl xl:text-5xl font-black text-[#183825] mb-4">
            Our{' '}
            <span className="text-[#2c6040] underline decoration-[#e9c43f] decoration-[5px] underline-offset-8">
              Product Range
            </span>
          </h2>
          <p className="text-[#4b504c] text-lg max-w-2xl mx-auto">
            From decorative lighting to heavy industrial equipment — explore our complete
            electrical supply catalogue.
          </p>
        </motion.div>

        {/* Category Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5"
        >
          {CATEGORIES.map((category) => (
            <motion.div key={category.id} variants={cardVariants}>
              <Link
                href={`/products?category=${category.slug}`}
                className="group block relative h-full rounded-2xl overflow-hidden bg-[#f8faf8] border border-[#d7e1da] hover:border-[#2c6040]/45 hover:bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(24,56,37,0.1)]"
              >
                {/* Content */}
                <div className="relative p-5 md:p-6">
                  {/* Icon */}
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#eaf1ec] group-hover:bg-[#2c6040] text-2xl mb-4 transition-colors duration-300">
                    <span className="group-hover:scale-110 transition-transform duration-300">
                      {ICON_MAP[category.id] || '⚡'}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-[#1e2620] font-bold text-sm md:text-base mb-1.5 group-hover:text-[#2c6040] transition-colors duration-200 leading-tight">
                    {category.name}
                  </h3>

                  {/* Description */}
                  <p className="text-[#626a64] text-xs leading-relaxed mb-4 line-clamp-2">
                    {category.description}
                  </p>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-2 border-t border-[#e5ede7]">
                    <span className="text-xs font-bold text-[#2c6040]">
                      {category.productCount}+ items
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#2c6040]/60 group-hover:text-[#2c6040] group-hover:translate-x-1 transition-all duration-200" />
                  </div>
                </div>

                {/* Bottom brand accent line */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2c6040] to-[#e9c43f] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25 }}
          className="text-center mt-10"
        >
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#2c6040] hover:bg-[#1f4a30] text-white font-bold rounded-xl shadow-[0_8px_24px_rgba(44,96,64,0.22)] transition-all duration-300 hover:-translate-y-0.5"
          >
            View All Products
            <ArrowRight className="w-4 h-4 text-[#f2ce47]" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
