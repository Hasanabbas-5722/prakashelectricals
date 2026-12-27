'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ShoppingCart, Trash2, Plus, Minus, ArrowRight, ChevronLeft } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useStore } from '@/store/useStore';

export default function CartPage() {
  const { cartItems, updateCartQuantity, removeFromCart, clearCart } = useStore();

  const categoryEmoji: Record<string, string> = {
    'decorative-lighting': '💡', 'led-lights': '🔆', 'ceiling-lights': '✨',
    'outdoor-lights': '🌟', 'wires-cables': '🔌', 'switches-sockets': '🔲',
    'mcb-protection': '⚡', 'distribution-boards': '🗄️', 'industrial-motors': '⚙️',
    'electrical-tools': '🔧', 'industrial-automation': '🤖', 'accessories': '🔩',
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-28 pb-20 bg-[#f4f7f5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl md:text-3xl font-black text-[#183825] flex items-center gap-3">
              <ShoppingCart className="w-7 h-7 text-[#2c6040]" />
              Shopping Cart
              {cartItems.length > 0 && (
                <span className="text-sm font-medium text-[#626a64]">
                  ({cartItems.reduce((s, i) => s + i.quantity, 0)} items)
                </span>
              )}
            </h1>
            <Link href="/products" className="flex items-center gap-1.5 text-[#4b504c] hover:text-[#2c6040] text-sm font-semibold transition-colors">
              <ChevronLeft className="w-4 h-4" /> Continue Shopping
            </Link>
          </div>

          {cartItems.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-24 bg-white rounded-3xl border border-[#d7e1da] shadow-sm"
            >
              <ShoppingCart className="w-16 h-16 text-[#2c6040]/25 mx-auto mb-4" />
              <h2 className="text-[#183825] font-bold text-xl mb-2">Your cart is empty</h2>
              <p className="text-[#626a64] text-sm mb-6">Add products from the catalogue to get started.</p>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#2c6040] text-white font-bold rounded-xl hover:bg-[#1f4a30] transition-all"
              >
                Browse Products <ArrowRight className="w-4 h-4 text-[#f2ce47]" />
              </Link>
            </motion.div>
          ) : (
            <div className="space-y-3">
              {cartItems.map((item) => (
                <motion.div
                  key={item.product.id}
                  layout
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="flex gap-4 p-4 rounded-2xl border border-[#d7e1da] bg-white shadow-sm"
                >
                  {/* Thumbnail */}
                  <div className="w-16 h-16 flex-shrink-0 rounded-xl bg-[#eaf1ec] flex items-center justify-center">
                    <div className="text-2xl">
                      {categoryEmoji[item.product.category] || '⚡'}
                    </div>
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/products/${item.product.slug}`}
                      className="text-[#1e2620] font-bold text-sm hover:text-[#2c6040] transition-colors line-clamp-1"
                    >
                      {item.product.name}
                    </Link>
                    <div className="text-[#626a64] text-xs mt-0.5">{item.product.brand} · {item.product.sku}</div>
                    {item.product.price ? (
                      <div className="text-[#2c6040] text-sm font-black mt-1">
                        ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                      </div>
                    ) : (
                      <div className="text-[#626a64] text-xs mt-1">Price on request</div>
                    )}
                  </div>

                  {/* Quantity */}
                  <div className="flex items-center gap-2">
                    <div className="flex items-center border border-[#d7e1da] rounded-lg overflow-hidden bg-[#f8faf8]">
                      <button
                        onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                        className="px-2.5 py-1.5 text-[#4b504c] hover:text-[#183825] hover:bg-[#eaf1ec] transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-3 py-1.5 text-[#183825] text-sm font-bold border-x border-[#d7e1da] min-w-[32px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                        className="px-2.5 py-1.5 text-[#4b504c] hover:text-[#183825] hover:bg-[#eaf1ec] transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="p-1.5 text-[#626a64] hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}

              {/* Footer Actions */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-[#d7e1da]">
                <button
                  onClick={clearCart}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 text-red-600 border border-red-200 bg-white rounded-xl hover:bg-red-50 transition-all text-sm font-semibold"
                >
                  <Trash2 className="w-4 h-4" /> Clear Cart
                </button>
                <Link
                  href="/#contact"
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#2c6040] text-white font-bold rounded-xl hover:bg-[#1f4a30] transition-all"
                >
                  Request Quote for Cart Items <ArrowRight className="w-4 h-4 text-[#f2ce47]" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
