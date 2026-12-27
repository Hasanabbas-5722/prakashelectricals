'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ShoppingCart, MessageSquare, Tag, CheckCircle,
  AlertCircle, Clock, ArrowRight, Share2
} from 'lucide-react';
import { type Product, CATEGORIES } from '@/data/products';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';

function AvailabilityInfo({ status }: { status: Product['availability'] }) {
  const info = {
    'in-stock': { icon: CheckCircle, label: 'In Stock', color: 'text-[#2c6040]', bg: 'bg-[#eaf1ec] border border-[#2c6040]/20' },
    'limited': { icon: AlertCircle, label: 'Limited Stock', color: 'text-[#8a6d0f]', bg: 'bg-[#fdf6d9] border border-[#e9c43f]/50' },
    'on-order': { icon: Clock, label: 'Available on Order', color: 'text-slate-700', bg: 'bg-slate-100 border border-slate-300' },
  };
  const { icon: Icon, label, color, bg } = info[status];
  return (
    <span className={cn('inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-bold', bg, color)}>
      <Icon className="w-4 h-4" /> {label}
    </span>
  );
}

export default function ProductDetailClient({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState<'cart' | 'enquiry' | null>(null);
  const { addToCart, addToEnquiry } = useStore();

  const categoryName = CATEGORIES.find((c) => c.slug === product.category)?.name || product.category;

  const categoryEmoji: Record<string, string> = {
    'decorative-lighting': '💡', 'led-lights': '🔆', 'ceiling-lights': '✨',
    'outdoor-lights': '🌟', 'wires-cables': '🔌', 'switches-sockets': '🔲',
    'mcb-protection': '⚡', 'distribution-boards': '🗄️', 'industrial-motors': '⚙️',
    'electrical-tools': '🔧', 'industrial-automation': '🤖', 'accessories': '🔩',
  };

  const handleAdd = (type: 'cart' | 'enquiry') => {
    if (type === 'cart') addToCart(product, quantity);
    else addToEnquiry(product, quantity);
    setAdded(type);
    setTimeout(() => setAdded(null), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
      {/* Main Grid */}
      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 mb-16">
        {/* Left: Image */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div className="relative aspect-square rounded-3xl overflow-hidden border border-[#d7e1da] bg-white shadow-sm">
            {product.images?.[0] ? (
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                className="object-contain p-8"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-[#f4f7f5]">
                <div className="text-[120px] opacity-20">⚡</div>
              </div>
            )}

            {product.badge && (
              <div className="absolute top-4 left-4 px-3 py-1 bg-[#e9c43f] text-[#183825] text-xs font-black uppercase rounded-lg z-10 shadow-sm">
                {product.badge}
              </div>
            )}
          </div>
        </motion.div>

        {/* Right: Details */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="space-y-5"
        >
          {/* Category & SKU */}
          <div className="flex items-center gap-3 flex-wrap">
            <Link
              href={`/products?category=${product.category}`}
              className="text-[#2c6040] text-xs font-bold uppercase tracking-widest hover:underline"
            >
              {categoryName}
            </Link>
            <span className="text-[#c0ccc4]">•</span>
            <span className="font-mono text-[#626a64] text-xs">SKU: {product.sku}</span>
          </div>

          {/* Title */}
          <h1 className="text-2xl md:text-3xl font-black text-[#183825] leading-tight">
            {product.name}
          </h1>

          {/* Brand */}
          <div className="flex items-center gap-2">
            <Tag className="w-4 h-4 text-[#2c6040]" />
            <span className="text-[#4b504c] text-sm font-semibold">{product.brand}</span>
          </div>

          {/* Availability */}
          <AvailabilityInfo status={product.availability} />

          {/* Description */}
          <p className="text-[#4b504c] leading-relaxed text-sm">
            {product.description}
          </p>

          {/* Price */}
          <div className="p-4 rounded-2xl bg-white border border-[#d7e1da] shadow-sm">
            {product.price ? (
              <div>
                <div className="text-[#626a64] text-xs mb-1">Price</div>
                <div className="text-[#2c6040] text-2xl font-black">
                  ₹{product.price.toLocaleString('en-IN')}
                </div>
                <p className="text-[#626a64] text-xs mt-1">* Exclusive of taxes. Subject to change.</p>
              </div>
            ) : (
              <div>
                <div className="text-[#626a64] text-xs mb-1">Pricing</div>
                <div className="text-[#183825] font-bold text-lg">Contact for Price</div>
                <p className="text-[#626a64] text-xs mt-1">
                  Pricing varies by quantity and market rates. Contact us for a quote.
                </p>
              </div>
            )}
          </div>

          {/* Quantity */}
          <div>
            <label className="block text-xs font-bold text-[#4b504c] uppercase tracking-widest mb-2">Quantity</label>
            <div className="flex items-center gap-2">
              <div className="flex items-center border border-[#d7e1da] rounded-xl overflow-hidden bg-white">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-4 py-3 text-[#4b504c] hover:text-[#183825] hover:bg-[#eaf1ec] transition-colors font-bold"
                >
                  −
                </button>
                <span className="px-4 py-3 text-[#183825] font-bold min-w-[48px] text-center border-x border-[#d7e1da]">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-4 py-3 text-[#4b504c] hover:text-[#183825] hover:bg-[#eaf1ec] transition-colors font-bold"
                >
                  +
                </button>
              </div>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-24 px-3 py-3 bg-white border border-[#d7e1da] rounded-xl text-[#183825] text-sm text-center focus:border-[#2c6040] transition-all"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={() => handleAdd('cart')}
              className={cn(
                'flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-sm transition-all duration-200',
                added === 'cart'
                  ? 'bg-[#1f4a30] text-white'
                  : 'bg-[#2c6040] hover:bg-[#1f4a30] text-white shadow-[0_8px_22px_rgba(44,96,64,0.22)]'
              )}
            >
              {added === 'cart' ? (
                <><CheckCircle className="w-4 h-4 text-[#f2ce47]" /> Added to Cart!</>
              ) : (
                <><ShoppingCart className="w-4 h-4 text-[#f2ce47]" /> Add to Cart</>
              )}
            </button>
            <button
              onClick={() => handleAdd('enquiry')}
              className={cn(
                'flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-sm transition-all duration-200',
                added === 'enquiry'
                  ? 'bg-[#eaf1ec] text-[#2c6040] border border-[#2c6040]/30'
                  : 'bg-[#e9c43f] hover:bg-[#f2ce47] text-[#183825]'
              )}
            >
              {added === 'enquiry' ? (
                <><CheckCircle className="w-4 h-4" /> Added!</>
              ) : (
                <><MessageSquare className="w-4 h-4" /> Add to Enquiry</>
              )}
            </button>
          </div>

          {/* Share */}
          <button
            onClick={() => navigator.clipboard?.writeText(window.location.href)}
            className="flex items-center gap-2 text-[#626a64] hover:text-[#2c6040] text-sm font-medium transition-colors"
          >
            <Share2 className="w-4 h-4" /> Copy link
          </button>
        </motion.div>
      </div>

      {/* Specifications */}
      {Object.keys(product.specifications).length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="mb-16"
        >
          <h2 className="text-xl font-black text-[#183825] mb-6">Technical Specifications</h2>
          <div className="bg-white border border-[#d7e1da] rounded-2xl shadow-[0_12px_40px_rgba(24,56,37,0.08)] overflow-hidden">
            <div className="grid md:grid-cols-2">
              {Object.entries(product.specifications).map(([key, value], i) => (
                <div
                  key={key}
                  className={cn(
                    'flex gap-4 px-5 py-3.5 border-b border-[#e5ede7]',
                    i % 2 === 0 ? 'bg-[#f8faf8]' : 'bg-white'
                  )}
                >
                  <span className="text-[#626a64] text-sm font-medium flex-1">{key}</span>
                  <span className="text-[#183825] text-sm font-bold flex-1">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* Tags */}
      {product.tags.length > 0 && (
        <div className="mb-16">
          <h3 className="text-sm font-bold text-[#4b504c] uppercase tracking-widest mb-3">Tags</h3>
          <div className="flex flex-wrap gap-2">
            {product.tags.map((tag) => (
              <Link
                key={tag}
                href={`/products?search=${encodeURIComponent(tag)}`}
                className="px-3 py-1 rounded-lg bg-white hover:bg-[#eaf1ec] text-[#4b504c] hover:text-[#2c6040] text-xs font-semibold border border-[#d7e1da] transition-all"
              >
                #{tag}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Related Products */}
      {related.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-black text-[#183825]">Related Products</h2>
            <Link
              href={`/products?category=${product.category}`}
              className="flex items-center gap-1 text-[#2c6040] text-sm font-bold hover:gap-2 transition-all"
            >
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {related.map((rel) => (
              <Link
                key={rel.id}
                href={`/products/${rel.slug}`}
                className="group p-4 rounded-2xl border border-[#d7e1da] hover:border-[#2c6040]/45 bg-white hover:shadow-md transition-all duration-300 hover:-translate-y-1"
              >
                <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">
                  {categoryEmoji[rel.category] || '⚡'}
                </div>
                <h4 className="text-[#1e2620] font-bold text-xs leading-snug mb-1 group-hover:text-[#2c6040] transition-colors line-clamp-2">
                  {rel.name}
                </h4>
                <span className="text-[#626a64] text-[10px]">{rel.brand}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
