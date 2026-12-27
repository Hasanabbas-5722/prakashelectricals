'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, MessageSquare, Eye, ChevronRight, Tag, Package } from 'lucide-react';
import { getFeaturedProducts } from '@/data/products';
import { useStore } from '@/store/useStore';
import type { Product } from '@/data/products';
import { cn } from '@/lib/utils';

function AvailabilityBadge({ status }: { status: Product['availability'] }) {
  const styles = {
    'in-stock': 'bg-[#eaf1ec] text-[#2c6040] border-[#2c6040]/20',
    'limited': 'bg-[#fdf6d9] text-[#8a6d0f] border-[#e9c43f]/50',
    'on-order': 'bg-slate-100 text-slate-700 border-slate-300',
  };
  const labels = {
    'in-stock': 'In Stock',
    'limited': 'Limited Stock',
    'on-order': 'On Order',
  };
  return (
    <span className={cn('inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border', styles[status])}>
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5" />
      {labels[status]}
    </span>
  );
}

function ProductCard({ product }: { product: Product }) {
  const [hovered, setHovered] = useState(false);
  const [imgError, setImgError] = useState(false);
  const { addToCart, addToEnquiry } = useStore();

  const hasImage = product.images?.[0] && !imgError;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45 }}
      className="group relative rounded-2xl overflow-hidden border border-[#d7e1da] hover:border-[#2c6040]/45 bg-white transition-all duration-300 hover:-translate-y-1.5 shadow-[0_4px_16px_rgba(24,56,37,0.05)] hover:shadow-[0_20px_48px_rgba(24,56,37,0.12)]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Badge */}
      {product.badge && (
        <div className="absolute top-3 left-3 z-10 px-2.5 py-0.5 bg-[#e9c43f] text-[#183825] text-[10px] font-black uppercase rounded-md shadow-sm">
          {product.badge}
        </div>
      )}

      {/* Image Area */}
      <div className="relative h-52 md:h-56 bg-white border-b border-[#edf2ee] overflow-hidden">
        {hasImage ? (
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-[#f4f7f5]">
            <div className="text-5xl opacity-30">⚡</div>
          </div>
        )}

        {/* Hover overlay with actions */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="absolute inset-0 bg-[#183825]/65 backdrop-blur-[2px] flex items-center justify-center gap-3"
            >
              <Link
                href={`/products/${product.slug}`}
                className="p-3 rounded-xl bg-white hover:bg-[#e9c43f] text-[#183825] transition-all duration-200 shadow-md"
                title="View product"
              >
                <Eye className="w-5 h-5" />
              </Link>
              <button
                onClick={() => addToCart(product, 1)}
                className="p-3 rounded-xl bg-white hover:bg-[#e9c43f] text-[#183825] transition-all duration-200 shadow-md"
                title="Add to cart"
              >
                <ShoppingCart className="w-5 h-5" />
              </button>
              <button
                onClick={() => addToEnquiry(product, 1)}
                className="p-3 rounded-xl bg-white hover:bg-[#e9c43f] text-[#183825] transition-all duration-200 shadow-md"
                title="Add to enquiry"
              >
                <MessageSquare className="w-5 h-5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Category & Availability */}
        <div className="flex items-center justify-between mb-2 gap-2">
          <span className="text-[#2c6040] text-[10px] font-bold uppercase tracking-widest truncate">
            {getCategoryLabel(product.category)}
          </span>
          <AvailabilityBadge status={product.availability} />
        </div>

        {/* Product Name */}
        <h3 className="text-[#1e2620] font-bold text-sm md:text-base leading-snug mb-1.5 group-hover:text-[#2c6040] transition-colors duration-200 line-clamp-2">
          {product.name}
        </h3>

        {/* Brand & SKU */}
        <div className="flex items-center gap-3 mb-3">
          <span className="flex items-center gap-1 text-[#626a64] text-xs font-medium">
            <Tag className="w-3 h-3 text-[#2c6040]" /> {product.brand}
          </span>
          <span className="text-[#626a64]/80 text-[10px] font-mono">{product.sku}</span>
        </div>

        {/* Short description */}
        <p className="text-[#4b504c] text-xs leading-relaxed mb-4 line-clamp-2">
          {product.shortDescription}
        </p>

        {/* Key Specs Preview */}
        {Object.keys(product.specifications).length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {Object.entries(product.specifications).slice(0, 3).map(([key, val]) => (
              <span
                key={key}
                className="px-2 py-0.5 bg-[#f4f7f5] border border-[#dce5df] rounded text-[10px] text-[#4b504c] font-mono"
              >
                {key}: {val}
              </span>
            ))}
          </div>
        )}

        {/* CTA Row */}
        <div className="flex gap-2">
          <Link
            href={`/products/${product.slug}`}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-[#2c6040] hover:bg-[#1f4a30] text-white text-xs font-bold rounded-xl transition-all duration-200"
          >
            View Details
          </Link>
          <button
            onClick={() => addToEnquiry(product, 1)}
            className="flex items-center justify-center gap-1.5 px-3 py-2.5 bg-[#eaf1ec] hover:bg-[#e9c43f] text-[#2c6040] hover:text-[#183825] text-xs font-semibold rounded-xl border border-[#2c6040]/15 hover:border-[#e9c43f] transition-all duration-200"
            title="Add to enquiry"
          >
            <MessageSquare className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function getCategoryLabel(slug: string): string {
  const map: Record<string, string> = {
    'decorative-lighting': 'Decorative Lighting',
    'led-lights': 'LED Lights',
    'ceiling-lights': 'Ceiling Lights',
    'outdoor-lights': 'Outdoor Lights',
    'wires-cables': 'Wires & Cables',
    'switches-sockets': 'Switches & Sockets',
    'mcb-protection': 'MCB & Protection',
    'distribution-boards': 'Distribution Boards',
    'industrial-motors': 'Industrial Motors',
    'electrical-tools': 'Electrical Tools',
    'industrial-automation': 'Industrial Automation',
    'accessories': 'Accessories',
  };
  return map[slug] || slug;
}

export default function FeaturedProducts() {
  const featured = getFeaturedProducts();

  return (
    <section id="featured" className="py-20 md:py-28 relative overflow-hidden bg-[#f4f7f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10"
        >
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#2c6040]/20 bg-white text-[#2c6040] text-xs font-bold uppercase tracking-widest mb-4">
              Featured Selection
            </span>
            <h2 className="text-3xl md:text-4xl xl:text-5xl font-black text-[#183825]">
              Popular{' '}
              <span className="text-[#2c6040] underline decoration-[#e9c43f] decoration-[5px] underline-offset-8">
                Products
              </span>
            </h2>
          </div>
          <Link
            href="/products"
            className="hidden md:flex items-center gap-1.5 text-[#2c6040] hover:text-[#183825] font-bold hover:gap-2.5 transition-all duration-200 text-sm"
          >
            View All Products <ChevronRight className="w-4 h-4" />
          </Link>
        </motion.div>

        {/* Sample Data Notice */}
        <div className="mb-6 p-3.5 rounded-xl border border-[#2c6040]/15 bg-white flex items-start gap-3">
          <Package className="w-4 h-4 text-[#2c6040] mt-0.5 flex-shrink-0" />
          <p className="text-[#4b504c] text-xs">
            <span className="text-[#2c6040] font-bold">Sample Catalogue:</span>{' '}
            Products below are representative examples. Call or WhatsApp us for current pricing and availability.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Mobile View All */}
        <div className="mt-8 text-center md:hidden">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#2c6040] text-white font-bold rounded-xl hover:bg-[#1f4a30] transition-all duration-300"
          >
            View All Products <ChevronRight className="w-4 h-4 text-[#f2ce47]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
