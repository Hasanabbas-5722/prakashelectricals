'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, MessageCircle, Send, CheckCircle, Loader2, User, ExternalLink } from 'lucide-react';
import { CATEGORIES } from '@/data/products';
import { cn } from '@/lib/utils';
import { BUSINESS_INFO } from '@/lib/business';

type FormState = 'idle' | 'submitting' | 'success' | 'error';

const INITIAL_FORM = {
  name: '',
  phone: '',
  email: '',
  category: '',
  quantity: '',
  message: '',
};

export default function ContactSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [state, setState] = useState<FormState>('idle');
  const [errors, setErrors] = useState<Partial<typeof INITIAL_FORM>>({});

  const validate = () => {
    const newErrors: Partial<typeof INITIAL_FORM> = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.phone.trim()) newErrors.phone = 'Phone number is required';
    else if (!/^[0-9+\-\s]{7,15}$/.test(form.phone))
      newErrors.phone = 'Enter a valid phone number';
    if (form.email && !/\S+@\S+\.\S+/.test(form.email))
      newErrors.email = 'Enter a valid email address';
    if (!form.message.trim()) newErrors.message = 'Message is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setState('submitting');
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setState('success');
    setForm(INITIAL_FORM);
  };

  const handleWhatsApp = () => {
    const msg = encodeURIComponent(
      `Hi Prakash Electrical, I would like to enquire about your products.\n\nName: ${form.name || 'Customer'}\nPhone: ${form.phone}\n${form.category ? `Category: ${form.category}\n` : ''}${form.message ? `Message: ${form.message}` : ''}`
    );
    window.open(`${BUSINESS_INFO.whatsappUrl}?text=${msg}`, '_blank');
  };

  return (
    <section id="contact" className="py-20 md:py-28 relative overflow-hidden bg-white card-facet-bg">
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
            Get In Touch
          </span>
          <h2 className="text-3xl md:text-4xl xl:text-5xl font-black text-[#183825] mb-4">
            Send Us an{' '}
            <span className="text-[#2c6040] underline decoration-[#e9c43f] decoration-[5px] underline-offset-8">
              Enquiry
            </span>
          </h2>
          <p className="text-[#4b504c] text-lg max-w-2xl mx-auto">
            Looking for a product, bulk pricing, or project consultation? Visit our store at
            Narol Chokdi, Ahmedabad or send us a message below.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Left: Contact Info from Visiting Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-4"
          >
            {/* Contact Person Card */}
            <div className="flex gap-4 p-5 rounded-2xl border border-[#d7e1da] bg-[#f8faf8]">
              <div className="flex-shrink-0 p-3 rounded-xl bg-[#2c6040] text-[#f2ce47] h-fit">
                <User className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[#626a64] text-[11px] font-bold uppercase tracking-widest mb-0.5">
                  Contact Person
                </div>
                <div className="text-[#183825] font-bold text-base">{BUSINESS_INFO.owner}</div>
                <div className="text-[#4b504c] text-xs mt-0.5">{BUSINESS_INFO.name}</div>
              </div>
            </div>

            {/* Phone Card */}
            <a
              href={BUSINESS_INFO.phoneHref}
              className="flex gap-4 p-5 rounded-2xl border border-[#d7e1da] hover:border-[#2c6040]/45 bg-[#f8faf8] hover:bg-white transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <div className="flex-shrink-0 p-3 rounded-xl bg-[#eaf1ec] text-[#2c6040] h-fit">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[#626a64] text-[11px] font-bold uppercase tracking-widest mb-0.5">
                  Phone &amp; WhatsApp
                </div>
                <div className="text-[#183825] font-bold text-base">{BUSINESS_INFO.phoneDisplay}</div>
                <div className="text-[#626a64] text-xs mt-0.5">Available during business hours</div>
              </div>
            </a>

            {/* Email Card */}
            <a
              href={BUSINESS_INFO.emailHref}
              className="flex gap-4 p-5 rounded-2xl border border-[#d7e1da] hover:border-[#2c6040]/45 bg-[#f8faf8] hover:bg-white transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <div className="flex-shrink-0 p-3 rounded-xl bg-[#eaf1ec] text-[#2c6040] h-fit">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[#626a64] text-[11px] font-bold uppercase tracking-widest mb-0.5">
                  Email
                </div>
                <div className="text-[#183825] font-bold text-sm">{BUSINESS_INFO.email}</div>
                <div className="text-[#626a64] text-xs mt-0.5">We respond within 24 hours</div>
              </div>
            </a>

            {/* Address Card */}
            <a
              href={BUSINESS_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-4 p-5 rounded-2xl border border-[#d7e1da] hover:border-[#2c6040]/45 bg-[#f8faf8] hover:bg-white transition-all duration-300 shadow-sm hover:shadow-md group"
            >
              <div className="flex-shrink-0 p-3 rounded-xl bg-[#fdf6d9] text-[#2c6040] h-fit">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[#626a64] text-[11px] font-bold uppercase tracking-widest mb-0.5">
                  Store Address
                </div>
                <div className="text-[#183825] font-bold text-sm leading-snug">
                  {BUSINESS_INFO.addressLine1}
                  <br />
                  {BUSINESS_INFO.addressLine2}
                </div>
                <div className="inline-flex items-center gap-1 text-[#2c6040] text-xs font-semibold mt-1.5 group-hover:underline">
                  Get Directions <ExternalLink className="w-3 h-3" />
                </div>
              </div>
            </a>

            {/* WhatsApp CTA */}
            <button
              onClick={handleWhatsApp}
              className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl bg-[#2c6040] hover:bg-[#1f4a30] text-white font-bold shadow-[0_10px_24px_rgba(44,96,64,0.22)] transition-all duration-300 hover:-translate-y-0.5 group"
            >
              <MessageCircle className="w-5 h-5 text-[#f2ce47] group-hover:scale-110 transition-transform" />
              Chat on WhatsApp ({BUSINESS_INFO.phoneDisplay})
            </button>

            {/* Google Map Embed */}
            <div className="rounded-2xl border border-[#d7e1da] bg-[#f4f7f5] overflow-hidden shadow-sm">
              <iframe
                title="Prakash Electrical & Industrial Supplies Location"
                src={BUSINESS_INFO.mapsEmbedUrl}
                className="w-full h-48 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <div className="bg-white border border-[#d7e1da] rounded-2xl shadow-[0_12px_40px_rgba(24,56,37,0.08)] p-6 md:p-8 h-full">
              {state === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <div className="p-4 rounded-full bg-[#eaf1ec] mb-4">
                    <CheckCircle className="w-10 h-10 text-[#2c6040]" />
                  </div>
                  <h3 className="text-[#183825] font-black text-xl mb-2">Enquiry Sent!</h3>
                  <p className="text-[#4b504c] text-sm max-w-sm">
                    Thank you for reaching out. We&apos;ll get back to you as soon as possible.
                  </p>
                  <button
                    onClick={() => setState('idle')}
                    className="mt-6 px-6 py-2.5 bg-[#2c6040] hover:bg-[#1f4a30] text-white font-bold rounded-xl transition-all duration-200"
                  >
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="border-b border-[#e5ede7] pb-4 mb-2">
                    <h3 className="text-[#183825] font-black text-xl">Request a Quote</h3>
                    <p className="text-[#626a64] text-sm mt-0.5">
                      Fill in your requirement and our team will respond promptly.
                    </p>
                  </div>

                  {/* Row 1: Name + Phone */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <FormField
                      label="Full Name *"
                      name="name"
                      type="text"
                      placeholder="Your name"
                      value={form.name}
                      onChange={handleChange}
                      error={errors.name}
                    />
                    <FormField
                      label="Phone Number *"
                      name="phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={handleChange}
                      error={errors.phone}
                    />
                  </div>

                  {/* Email */}
                  <FormField
                    label="Email Address"
                    name="email"
                    type="email"
                    placeholder="your@email.com (optional)"
                    value={form.email}
                    onChange={handleChange}
                    error={errors.email}
                  />

                  {/* Row 2: Category + Quantity */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#4b504c] uppercase tracking-wider mb-1.5">
                        Product Category
                      </label>
                      <select
                        name="category"
                        value={form.category}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-[#f8faf8] border border-[#d7e1da] rounded-xl text-[#1e2620] text-sm focus:border-[#2c6040] transition-all duration-200"
                      >
                        <option value="">Select category</option>
                        {CATEGORIES.map((cat) => (
                          <option key={cat.id} value={cat.name}>{cat.name}</option>
                        ))}
                        <option value="Multiple">Multiple Categories</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <FormField
                      label="Quantity / Requirement"
                      name="quantity"
                      type="text"
                      placeholder="e.g. 100 metres, 5 units"
                      value={form.quantity}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-bold text-[#4b504c] uppercase tracking-wider mb-1.5">
                      Message / Enquiry *
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Describe the products you need, project details, or any questions…"
                      className={cn(
                        'w-full px-4 py-3 bg-[#f8faf8] border rounded-xl text-[#1e2620] text-sm placeholder-[#8c968f] focus:border-[#2c6040] transition-all duration-200 resize-none',
                        errors.message ? 'border-red-500' : 'border-[#d7e1da]'
                      )}
                    />
                    {errors.message && (
                      <p className="mt-1 text-red-600 text-xs font-medium">{errors.message}</p>
                    )}
                  </div>

                  {/* Submit */}
                  <div className="flex gap-3 pt-1">
                    <button
                      type="submit"
                      disabled={state === 'submitting'}
                      className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-[#2c6040] hover:bg-[#1f4a30] text-white font-bold rounded-xl transition-all duration-200 shadow-[0_8px_22px_rgba(44,96,64,0.22)] disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {state === 'submitting' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Sending…
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 text-[#f2ce47]" />
                          Submit Enquiry
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleWhatsApp}
                      className="flex items-center justify-center gap-2 px-5 py-3.5 bg-[#e9c43f] hover:bg-[#f2ce47] text-[#183825] font-bold rounded-xl transition-all duration-200 shadow-sm"
                      title="Send via WhatsApp"
                    >
                      <MessageCircle className="w-5 h-5" />
                    </button>
                  </div>

                  <p className="text-[#626a64] text-xs text-center">
                    By submitting, you agree to be contacted regarding your enquiry.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FormField({
  label,
  name,
  type,
  placeholder,
  value,
  onChange,
  error,
}: {
  label: string;
  name: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
}) {
  return (
    <div>
      <label className="block text-xs font-bold text-[#4b504c] uppercase tracking-wider mb-1.5">
        {label}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={cn(
          'w-full px-4 py-3 bg-[#f8faf8] border rounded-xl text-[#1e2620] text-sm placeholder-[#8c968f] focus:border-[#2c6040] transition-all duration-200',
          error ? 'border-red-500' : 'border-[#d7e1da]'
        )}
      />
      {error && <p className="mt-1 text-red-600 text-xs font-medium">{error}</p>}
    </div>
  );
}
