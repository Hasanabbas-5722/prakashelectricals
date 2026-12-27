'use client';

import Link from 'next/link';
import { MessageCircle, Phone, Mail, MapPin, User } from 'lucide-react';
import { CATEGORIES } from '@/data/products';
import PrakashLogo from '@/components/PrakashLogo';
import { BUSINESS_INFO } from '@/lib/business';

const QUICK_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'Industrial Solutions', href: '/#solutions' },
  { label: 'About Us', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
  { label: 'Request a Quote', href: '/#contact' },
  { label: 'Enquiry List', href: '/enquiry' },
];

const SOCIAL_LINKS = [
  { label: 'WhatsApp', href: BUSINESS_INFO.whatsappUrl, icon: '💬' },
  { label: 'Facebook', href: '#', icon: '📘' },
  { label: 'Instagram', href: '#', icon: '📷' },
  { label: 'YouTube', href: '#', icon: '▶️' },
];

export default function Footer() {
  const topCategories = CATEGORIES.slice(0, 6);
  const year = 2026;

  return (
    <footer className="relative bg-[#183825] text-white overflow-hidden">
      {/* Top golden accent line */}
      <div className="h-1 w-full bg-gradient-to-r from-[#2c6040] via-[#e9c43f] to-[#2c6040]" />

      {/* Subtle pattern */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(233,196,63,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(233,196,63,0.4) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div className="absolute top-0 left-1/4 w-72 h-72 rounded-full blur-[150px] bg-[#e9c43f]/10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Main footer content */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 py-14 md:py-16">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-2">
            {/* Visiting Card Logo (dark background variant) */}
            <Link href="/" className="inline-block mb-5 group" aria-label={BUSINESS_INFO.name}>
              <PrakashLogo variant="dark" className="h-12 md:h-14 w-auto transition-transform duration-200 group-hover:scale-[1.02]" />
            </Link>

            {/* Description */}
            <p className="text-[#c5d4ca] text-sm leading-relaxed mb-6 max-w-sm">
              Your trusted partner for electrical products and industrial equipment in Ahmedabad.
              Retail, wholesale and industrial supply under one roof.
            </p>

            {/* Contact Details from Visiting Card */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-[#d3e0d7] text-sm">
                <User className="w-4 h-4 text-[#f2ce47] flex-shrink-0" />
                <span className="font-semibold text-white">{BUSINESS_INFO.owner}</span>
              </div>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex items-center gap-3 text-[#d3e0d7] hover:text-[#f2ce47] text-sm transition-colors duration-200 group"
              >
                <Phone className="w-4 h-4 text-[#f2ce47] flex-shrink-0" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <a
                href={BUSINESS_INFO.emailHref}
                className="flex items-center gap-3 text-[#d3e0d7] hover:text-[#f2ce47] text-sm transition-colors duration-200 group"
              >
                <Mail className="w-4 h-4 text-[#f2ce47] flex-shrink-0" />
                <span>{BUSINESS_INFO.email}</span>
              </a>
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-[#d3e0d7] hover:text-[#f2ce47] text-sm transition-colors duration-200 group max-w-sm"
              >
                <MapPin className="w-4 h-4 text-[#f2ce47] flex-shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.addressFull}</span>
              </a>
            </div>

            {/* WhatsApp Button */}
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 mt-6 px-5 py-2.5 bg-[#e9c43f] hover:bg-[#f2ce47] text-[#183825] text-sm font-bold rounded-xl shadow-md transition-all duration-200 hover:-translate-y-0.5"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-5 flex items-center gap-2">
              <span className="w-1.5 h-4 bg-[#e9c43f] rounded-full" />
              Quick Links
            </h4>
            <ul className="space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[#c5d4ca] hover:text-[#f2ce47] text-sm transition-colors duration-200 hover:translate-x-0.5 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-5 flex items-center gap-2">
              <span className="w-1.5 h-4 bg-[#e9c43f] rounded-full" />
              Categories
            </h4>
            <ul className="space-y-3">
              {topCategories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/products?category=${cat.slug}`}
                    className="text-[#c5d4ca] hover:text-[#f2ce47] text-sm transition-colors duration-200 hover:translate-x-0.5 inline-block"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/products"
                  className="text-[#f2ce47] hover:text-white text-sm transition-colors duration-200 font-semibold"
                >
                  View All →
                </Link>
              </li>
            </ul>
          </div>

          {/* Social & Info */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-5 flex items-center gap-2">
              <span className="w-1.5 h-4 bg-[#e9c43f] rounded-full" />
              Follow Us
            </h4>
            <div className="grid grid-cols-2 gap-2 mb-6">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/10 hover:bg-[#e9c43f]/20 text-[#d3e0d7] hover:text-[#f2ce47] text-xs font-medium transition-all duration-200"
                >
                  <span>{social.icon}</span>
                  {social.label}
                </a>
              ))}
            </div>

            {/* Business hours */}
            <div className="p-4 rounded-xl border border-white/15 bg-[#122b1c]">
              <h5 className="text-white text-xs font-bold mb-2">Business Hours</h5>
              <div className="space-y-1 text-xs text-[#c5d4ca]">
                <div className="flex justify-between">
                  <span>Mon – Sat</span>
                  <span className="text-[#f2ce47] font-medium">Visit / Call</span>
                </div>
                <div className="flex justify-between">
                  <span>Location</span>
                  <span className="text-white">Narol, Ahmedabad</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#a6bcae] text-xs">
            © {year} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="#" className="text-[#a6bcae] hover:text-[#f2ce47] text-xs transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-[#a6bcae] hover:text-[#f2ce47] text-xs transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
