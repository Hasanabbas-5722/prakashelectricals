'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Factory, Building2, HardHat, Wrench, Warehouse, Zap, Settings2,
  ArrowRight, ChevronRight, MessageCircle
} from 'lucide-react';
import { BUSINESS_INFO } from '@/lib/business';

const SOLUTIONS = [
  {
    icon: Factory,
    title: 'Manufacturing Plants',
    description: 'Complete electrical supply for production facilities — motors, control panels, industrial automation and power distribution systems.',
    tags: ['Motors & Drives', 'PLC Systems', 'Panel Boards', 'Industrial Cables'],
  },
  {
    icon: Building2,
    title: 'Commercial Buildings',
    description: 'Premium lighting, wiring solutions and electrical infrastructure for offices, malls, hotels and commercial complexes.',
    tags: ['LED Lighting', 'Wiring Systems', 'DB Boards', 'UPS & Power'],
  },
  {
    icon: HardHat,
    title: 'Electrical Contractors',
    description: 'Wholesale supply of wires, MCBs, switches and accessories for residential, commercial and industrial projects.',
    tags: ['Bulk Wires', 'MCB & RCCB', 'Switches', 'Conduits & Trunking'],
  },
  {
    icon: Wrench,
    title: 'Construction Projects',
    description: 'Complete electrical material supply for new construction — from temporary power to final fit-out electrical.',
    tags: ['Project Supply', 'Site Tools', 'DB & Panels', 'Earthing Systems'],
  },
  {
    icon: Warehouse,
    title: 'Warehouses & Logistics',
    description: 'High-bay LED lighting, industrial power systems and electrical infrastructure for large warehouse operations.',
    tags: ['High-Bay Lights', 'Industrial Power', 'Emergency Lighting', 'Control Panels'],
  },
  {
    icon: Settings2,
    title: 'Industrial Maintenance',
    description: 'Spare parts, replacement motors, control components and electrical tools for plant maintenance teams.',
    tags: ['Spare Motors', 'Control Gear', 'Testing Tools', 'Safety Equipment'],
  },
  {
    icon: Zap,
    title: 'Factories & Process',
    description: 'VFDs, contactors, relays, sensors and automation components for process industries and production lines.',
    tags: ['VFDs', 'Contactors & Relays', 'Sensors', 'Automation Parts'],
  },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' as const } },
};

export default function IndustrialSolutions() {
  return (
    <section id="solutions" className="py-20 md:py-28 relative overflow-hidden bg-white card-facet-bg">
      <div className="absolute inset-0 grid-overlay opacity-45 pointer-events-none" />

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
            Industrial Solutions
          </span>
          <h2 className="text-3xl md:text-4xl xl:text-5xl font-black text-[#183825] mb-4">
            Solutions for{' '}
            <span className="text-[#2c6040] underline decoration-[#e9c43f] decoration-[5px] underline-offset-8">
              Every Industry
            </span>
          </h2>
          <p className="text-[#4b504c] text-lg max-w-2xl mx-auto">
            We supply electrical products and industrial equipment to manufacturing plants,
            contractors, builders and industrial operations across Ahmedabad &amp; Gujarat.
          </p>
        </motion.div>

        {/* Solutions Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          {SOLUTIONS.map((solution, i) => (
            <motion.div
              key={solution.title}
              variants={cardVariants}
              className={i === 0 ? 'md:col-span-2 lg:col-span-1 xl:col-span-1' : ''}
            >
              <div className="group relative h-full rounded-2xl p-6 border border-[#d7e1da] hover:border-[#2c6040]/45 bg-[#f8faf8] hover:bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(24,56,37,0.1)] overflow-hidden">
                {/* Icon */}
                <div className="inline-flex p-3 rounded-xl mb-4 bg-[#eaf1ec] text-[#2c6040] group-hover:bg-[#2c6040] group-hover:text-[#f2ce47] transition-all duration-300">
                  <solution.icon className="w-6 h-6" />
                </div>

                {/* Title */}
                <h3 className="text-[#1e2620] font-bold text-base mb-2 group-hover:text-[#2c6040] transition-colors duration-200">
                  {solution.title}
                </h3>

                {/* Description */}
                <p className="text-[#4b504c] text-sm leading-relaxed mb-4">
                  {solution.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {solution.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#eaf1ec] text-[#2c6040] border border-[#2c6040]/15"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Learn More */}
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2c6040] group-hover:gap-2.5 transition-all duration-200"
                >
                  Enquire Now <ArrowRight className="w-3.5 h-3.5 text-[#c9a11e]" />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Industrial Quote CTA Banner (Rich Forest Green + Gold accent matching card) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25, duration: 0.6 }}
          className="mt-14 relative overflow-hidden rounded-3xl bg-[#183825] p-8 md:p-12 shadow-[0_24px_60px_rgba(24,56,37,0.22)]"
        >
          {/* Decorative gold accent bar */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#e9c43f] via-[#f2ce47] to-[#2c6040]" />

          {/* Decorative icon */}
          <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-10 hidden sm:block">
            <Factory className="w-36 h-36 text-[#f2ce47]" />
          </div>

          <div className="relative max-w-xl">
            <h3 className="text-2xl md:text-3xl font-black text-white mb-3">
              Need Industrial Quantities?
            </h3>
            <p className="text-[#c5d4ca] mb-6 leading-relaxed">
              We supply to manufacturing plants, contractors, builders and industrial procurement
              teams. Contact us for bulk pricing, project quotes and technical consultation.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#e9c43f] hover:bg-[#f2ce47] text-[#183825] font-bold rounded-xl transition-all duration-300 shadow-md hover:-translate-y-0.5"
              >
                Request Industrial Quotation
                <ChevronRight className="w-4 h-4" />
              </Link>
              <a
                href={`${BUSINESS_INFO.whatsappUrl}?text=${encodeURIComponent('Hi Prakash Electrical, I need an industrial supply quotation.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-300 hover:-translate-y-0.5"
              >
                <MessageCircle className="w-4 h-4 text-[#f2ce47]" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
