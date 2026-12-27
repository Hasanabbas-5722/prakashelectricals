'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { MessageSquare, Trash2, Send, CheckCircle, Loader2, ChevronLeft, ArrowRight, Package } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useStore } from '@/store/useStore';
import { BUSINESS_INFO } from '@/lib/business';

export default function EnquiryPage() {
  const { enquiryItems, removeFromEnquiry, clearEnquiry } = useStore();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [contact, setContact] = useState({ name: '', phone: '', email: '', note: '' });

  const categoryEmoji: Record<string, string> = {
    'decorative-lighting': '💡', 'led-lights': '🔆', 'ceiling-lights': '✨',
    'outdoor-lights': '🌟', 'wires-cables': '🔌', 'switches-sockets': '🔲',
    'mcb-protection': '⚡', 'distribution-boards': '🗄️', 'industrial-motors': '⚙️',
    'electrical-tools': '🔧', 'industrial-automation': '🤖', 'accessories': '🔩',
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitting(false);
    setSubmitted(true);
    clearEnquiry();
  };

  const handleWhatsApp = () => {
    const items = enquiryItems.map((i) => `• ${i.product.name} (Qty: ${i.quantity})`).join('\n');
    const msg = encodeURIComponent(
      `Hi Prakash Electrical, I would like a quotation for the following products:\n\n${items}\n\nName: ${contact.name}\nPhone: ${contact.phone}\n${contact.note ? `Note: ${contact.note}` : ''}`
    );
    window.open(`${BUSINESS_INFO.whatsappUrl}?text=${msg}`, '_blank');
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-28 pb-20 bg-[#f4f7f5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl md:text-3xl font-black text-[#183825] flex items-center gap-3">
              <MessageSquare className="w-7 h-7 text-[#2c6040]" />
              Enquiry List
            </h1>
            <Link href="/products" className="flex items-center gap-1.5 text-[#4b504c] hover:text-[#2c6040] text-sm font-semibold transition-colors">
              <ChevronLeft className="w-4 h-4" /> Back to Products
            </Link>
          </div>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-24 bg-white rounded-3xl border border-[#d7e1da] shadow-sm"
            >
              <div className="p-5 rounded-full bg-[#eaf1ec] w-fit mx-auto mb-5">
                <CheckCircle className="w-12 h-12 text-[#2c6040]" />
              </div>
              <h2 className="text-[#183825] font-black text-2xl mb-2">Enquiry Submitted!</h2>
              <p className="text-[#4b504c] text-sm max-w-sm mx-auto mb-6">
                Thank you for your enquiry. Our team will contact you shortly with product details and pricing.
              </p>
              <Link href="/products" className="inline-flex items-center gap-2 px-6 py-3 bg-[#2c6040] text-white font-bold rounded-xl hover:bg-[#1f4a30] transition-all">
                Continue Shopping <ArrowRight className="w-4 h-4 text-[#f2ce47]" />
              </Link>
            </motion.div>
          ) : enquiryItems.length === 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-24 bg-white rounded-3xl border border-[#d7e1da] shadow-sm">
              <Package className="w-16 h-16 text-[#2c6040]/25 mx-auto mb-4" />
              <h2 className="text-[#183825] font-bold text-xl mb-2">Your enquiry list is empty</h2>
              <p className="text-[#626a64] text-sm mb-6">
                Browse products and click &ldquo;Add to Enquiry&rdquo; to build your enquiry list.
              </p>
              <Link href="/products" className="inline-flex items-center gap-2 px-6 py-3 bg-[#2c6040] text-white font-bold rounded-xl hover:bg-[#1f4a30] transition-all">
                Browse Products <ArrowRight className="w-4 h-4 text-[#f2ce47]" />
              </Link>
            </motion.div>
          ) : (
            <div className="grid lg:grid-cols-5 gap-8">
              {/* Items */}
              <div className="lg:col-span-3 space-y-3">
                <h2 className="text-[#183825] font-bold text-sm uppercase tracking-widest mb-4">
                  Products ({enquiryItems.length})
                </h2>
                {enquiryItems.map((item) => (
                  <motion.div
                    key={item.product.id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex gap-4 p-4 rounded-2xl border border-[#d7e1da] bg-white shadow-sm"
                  >
                    <div className="w-14 h-14 flex-shrink-0 rounded-xl bg-[#eaf1ec] flex items-center justify-center">
                      <div className="text-2xl">
                        {categoryEmoji[item.product.category] || '⚡'}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[#1e2620] font-bold text-sm line-clamp-1">{item.product.name}</div>
                      <div className="text-[#626a64] text-xs mt-0.5">{item.product.brand} · Qty: {item.quantity}</div>
                      <div className="text-[#2c6040] text-xs font-semibold mt-0.5">Price on enquiry</div>
                    </div>
                    <button
                      onClick={() => removeFromEnquiry(item.product.id)}
                      className="text-[#626a64] hover:text-red-600 transition-colors p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))}

                <button
                  onClick={clearEnquiry}
                  className="flex items-center gap-2 text-red-600 text-xs font-semibold hover:text-red-700 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Clear all
                </button>
              </div>

              {/* Form */}
              <div className="lg:col-span-2">
                <form onSubmit={handleSubmit} className="bg-white border border-[#d7e1da] rounded-2xl shadow-[0_12px_40px_rgba(24,56,37,0.08)] p-6 space-y-4 sticky top-28">
                  <h2 className="text-[#183825] font-bold text-base mb-4">Your Contact Details</h2>

                  {[
                    { label: 'Full Name *', name: 'name', type: 'text', placeholder: 'Your name', required: true },
                    { label: 'Phone Number *', name: 'phone', type: 'tel', placeholder: '+91 98765 43210', required: true },
                    { label: 'Email', name: 'email', type: 'email', placeholder: 'optional', required: false },
                  ].map((field) => (
                    <div key={field.name}>
                      <label className="block text-xs font-bold text-[#4b504c] uppercase tracking-wider mb-1.5">
                        {field.label}
                      </label>
                      <input
                        type={field.type}
                        required={field.required}
                        placeholder={field.placeholder}
                        value={contact[field.name as keyof typeof contact]}
                        onChange={(e) => setContact((c) => ({ ...c, [field.name]: e.target.value }))}
                        className="w-full px-3 py-2.5 bg-[#f8faf8] border border-[#d7e1da] rounded-xl text-[#1e2620] text-sm placeholder-[#8c968f] focus:border-[#2c6040] transition-all"
                      />
                    </div>
                  ))}

                  <div>
                    <label className="block text-xs font-bold text-[#4b504c] uppercase tracking-wider mb-1.5">
                      Additional Notes
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Delivery requirements, project details, etc."
                      value={contact.note}
                      onChange={(e) => setContact((c) => ({ ...c, note: e.target.value }))}
                      className="w-full px-3 py-2.5 bg-[#f8faf8] border border-[#d7e1da] rounded-xl text-[#1e2620] text-sm placeholder-[#8c968f] focus:border-[#2c6040] transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full flex items-center justify-center gap-2 py-3 bg-[#2c6040] hover:bg-[#1f4a30] text-white font-bold rounded-xl transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4 text-[#f2ce47]" />}
                    {submitting ? 'Submitting…' : 'Submit Enquiry'}
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsApp}
                    className="w-full flex items-center justify-center gap-2 py-3 bg-[#e9c43f] hover:bg-[#f2ce47] text-[#183825] font-bold rounded-xl transition-all"
                  >
                    <MessageSquare className="w-4 h-4" /> Send via WhatsApp
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
