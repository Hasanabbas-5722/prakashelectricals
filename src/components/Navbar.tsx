'use client';

import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu, X, Search, ShoppingCart, MessageSquare,
  ChevronDown, Phone
} from 'lucide-react';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';
import PrakashLogo from '@/components/PrakashLogo';
import { BUSINESS_INFO } from '@/lib/business';

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  {
    label: 'Products',
    href: '/products',
    children: [
      { label: 'Decorative Lighting', href: '/products?category=decorative-lighting' },
      { label: 'LED Lights & Panels', href: '/products?category=led-lights' },
      { label: 'Ceiling Lights', href: '/products?category=ceiling-lights' },
      { label: 'Outdoor Lighting', href: '/products?category=outdoor-lights' },
      { label: 'Wires & Cables', href: '/products?category=wires-cables' },
      { label: 'Switches & Sockets', href: '/products?category=switches-sockets' },
    ],
  },
  { label: 'Lighting', href: '/products?category=decorative-lighting' },
  { label: 'Industrial', href: '/products?category=industrial-motors' },
  { label: 'Solutions', href: '/#solutions' },
  { label: 'About Us', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const { cartItems, enquiryItems, setSearchQuery } = useStore();
  const cartCount = cartItems.reduce((s, i) => s + i.quantity, 0);
  const enquiryCount = enquiryItems.length;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(searchValue);
    setSearchOpen(false);
    window.location.href = `/products?search=${encodeURIComponent(searchValue)}`;
  };

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-white/95 backdrop-blur-xl border-b border-[#2c6040]/15 shadow-[0_4px_24px_rgba(24,56,37,0.08)]'
            : 'bg-white/85 backdrop-blur-md border-b border-[#2c6040]/10'
        )}
      >
        {/* Subtle top brand bar matching card green & gold */}
        <div className="h-1 w-full bg-gradient-to-r from-[#2c6040] via-[#e9c43f] to-[#2c6040]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-[76px]">
            {/* Visiting Card Logo */}
            <Link href="/" className="flex items-center group flex-shrink-0" aria-label={BUSINESS_INFO.name}>
              <PrakashLogo variant="light" className="h-10 sm:h-11 md:h-12 w-auto transition-transform duration-200 group-hover:scale-[1.02]" />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-0.5">
              {NAV_ITEMS.map((item) => (
                <div
                  key={item.label}
                  className="relative group"
                  onMouseEnter={() => item.children && setActiveDropdown(item.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      'flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-200',
                      'text-[#4b504c] hover:text-[#2c6040] hover:bg-[#2c6040]/6'
                    )}
                  >
                    {item.label}
                    {item.children && (
                      <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180" />
                    )}
                  </Link>

                  {/* Dropdown */}
                  {item.children && (
                    <AnimatePresence>
                      {activeDropdown === item.label && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.97 }}
                          transition={{ duration: 0.15 }}
                          className="absolute top-full left-0 mt-2 w-60 bg-white border border-[#2c6040]/15 rounded-2xl py-2 shadow-[0_16px_40px_rgba(24,56,37,0.12)]"
                        >
                          {item.children.map((child) => (
                            <Link
                              key={child.label}
                              href={child.href}
                              className="block px-4 py-2.5 text-sm font-medium text-[#4b504c] hover:text-[#2c6040] hover:bg-[#eaf1ec] transition-colors duration-150"
                              onClick={() => setActiveDropdown(null)}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              {/* Search */}
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 text-[#4b504c] hover:text-[#2c6040] transition-colors duration-200 rounded-lg hover:bg-[#2c6040]/6"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Enquiry */}
              <Link
                href="/enquiry"
                className="relative p-2 text-[#4b504c] hover:text-[#2c6040] transition-colors duration-200 rounded-lg hover:bg-[#2c6040]/6"
                aria-label="Enquiry list"
              >
                <MessageSquare className="w-5 h-5" />
                {enquiryCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#e9c43f] text-[#183825] text-[10px] font-black rounded-full flex items-center justify-center shadow-sm">
                    {enquiryCount}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <Link
                href="/cart"
                className="relative p-2 text-[#4b504c] hover:text-[#2c6040] transition-colors duration-200 rounded-lg hover:bg-[#2c6040]/6"
                aria-label="Shopping cart"
              >
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#2c6040] text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-sm">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* Quote Button */}
              <Link
                href="/#contact"
                className="hidden md:flex items-center gap-2 px-4 py-2 bg-[#2c6040] text-white text-sm font-bold rounded-lg hover:bg-[#1f4a30] transition-all duration-200 shadow-[0_6px_18px_rgba(44,96,64,0.22)] ml-1.5"
              >
                <Phone className="w-3.5 h-3.5 text-[#f2ce47]" />
                Get Quote
              </Link>

              {/* Mobile Menu Toggle */}
              <button
                className="lg:hidden p-2 text-[#4b504c] hover:text-[#2c6040] transition-colors"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle mobile menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden overflow-hidden bg-white border-t border-[#2c6040]/12 shadow-lg"
            >
              <div className="px-4 py-4 space-y-1">
                {NAV_ITEMS.map((item) => (
                  <div key={item.label}>
                    <Link
                      href={item.href}
                      className="block px-4 py-3 text-sm font-semibold text-[#1e2620] hover:text-[#2c6040] hover:bg-[#eaf1ec] rounded-lg transition-colors"
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </Link>
                    {item.children && (
                      <div className="pl-6 space-y-0.5 mt-1">
                        {item.children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            className="block px-4 py-2 text-xs font-medium text-[#4b504c] hover:text-[#2c6040] hover:bg-[#eaf1ec] rounded-lg transition-colors"
                            onClick={() => setMobileOpen(false)}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <div className="pt-3 border-t border-[#2c6040]/10 space-y-2">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="flex items-center justify-center gap-2 w-full px-4 py-2.5 border border-[#2c6040]/25 text-[#2c6040] text-sm font-semibold rounded-lg hover:bg-[#eaf1ec] transition-all"
                  >
                    <Phone className="w-4 h-4" />
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                  <Link
                    href="/#contact"
                    className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-[#2c6040] text-white text-sm font-bold rounded-lg hover:bg-[#1f4a30] transition-all"
                    onClick={() => setMobileOpen(false)}
                  >
                    Request a Quote
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-[#183825]/60 backdrop-blur-md flex items-start justify-center pt-24 px-4"
            onClick={(e) => e.target === e.currentTarget && setSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full max-w-2xl"
            >
              <form onSubmit={handleSearch} className="relative">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#2c6040]" />
                <input
                  ref={searchRef}
                  type="text"
                  placeholder="Search products, brands, categories…"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  className="w-full pl-14 pr-16 py-5 bg-white border-2 border-[#2c6040]/25 rounded-2xl text-[#1e2620] placeholder-[#626a64] text-lg shadow-2xl focus:border-[#2c6040] transition-all"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-[#4b504c] hover:text-[#2c6040] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </form>
              <p className="text-center text-xs text-white/90 mt-4">
                Press <kbd className="px-1.5 py-0.5 bg-white/20 rounded font-mono">Enter</kbd> to search •{' '}
                <kbd className="px-1.5 py-0.5 bg-white/20 rounded font-mono">Esc</kbd> to close
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
