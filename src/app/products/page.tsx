'use client';

import { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, SlidersHorizontal, X, ShoppingCart, MessageSquare,
  Eye, Grid3X3, List, ChevronRight, Package, Tag
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { PRODUCTS, CATEGORIES, type Product } from '@/data/products';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';

type ViewMode = 'grid' | 'list';

function AvailabilityBadge({ status }: { status: Product['availability'] }) {
  const styles = {
    'in-stock': 'bg-[#eaf1ec] text-[#2c6040]',
    'limited': 'bg-[#fdf6d9] text-[#8a6d0f]',
    'on-order': 'bg-slate-100 text-slate-700',
  };
  const labels = {
    'in-stock': 'In Stock',
    'limited': 'Limited',
    'on-order': 'On Order',
  };
  return (
    <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', styles[status])}>
      {labels[status]}
    </span>
  );
}

function ProductGridCard({ product }: { product: Product }) {
  const [hovered, setHovered] = useState(false);
  const { addToCart, addToEnquiry } = useStore();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.25 }}
      className="group relative rounded-2xl overflow-hidden border border-[#d7e1da] hover:border-[#2c6040]/45 bg-white transition-all duration-300 hover:-translate-y-1 shadow-[0_4px_14px_rgba(24,56,37,0.04)] hover:shadow-[0_18px_40px_rgba(24,56,37,0.12)]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {product.badge && (
        <div className="absolute top-3 left-3 z-10 px-2 py-0.5 bg-[#e9c43f] text-[#183825] text-[10px] font-black uppercase rounded-md shadow-sm">
          {product.badge}
        </div>
      )}

      {/* Image Area */}
      <div className="relative h-44 bg-white border-b border-[#edf2ee] overflow-hidden">
        {product.images?.[0] ? (
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-contain p-3 group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-[#f4f7f5]">
            <div className="text-5xl opacity-30">⚡</div>
          </div>
        )}

        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[#183825]/65 backdrop-blur-[2px] flex items-center justify-center gap-2.5"
            >
              <Link href={`/products/${product.slug}`} className="p-2.5 rounded-xl bg-white hover:bg-[#e9c43f] text-[#183825] transition-all shadow-md">
                <Eye className="w-4 h-4" />
              </Link>
              <button onClick={() => addToCart(product, 1)} className="p-2.5 rounded-xl bg-white hover:bg-[#e9c43f] text-[#183825] transition-all shadow-md">
                <ShoppingCart className="w-4 h-4" />
              </button>
              <button onClick={() => addToEnquiry(product, 1)} className="p-2.5 rounded-xl bg-white hover:bg-[#e9c43f] text-[#183825] transition-all shadow-md">
                <MessageSquare className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-1.5 gap-2">
          <span className="text-[#2c6040] text-[10px] font-bold uppercase tracking-widest truncate">
            {CATEGORIES.find((c) => c.slug === product.category)?.name || product.category}
          </span>
          <AvailabilityBadge status={product.availability} />
        </div>

        <h3 className="text-[#1e2620] font-bold text-sm leading-snug mb-1 group-hover:text-[#2c6040] transition-colors line-clamp-2">
          {product.name}
        </h3>

        <div className="flex items-center gap-2 mb-2">
          <span className="flex items-center gap-1 text-[#626a64] text-xs font-medium">
            <Tag className="w-3 h-3 text-[#2c6040]" /> {product.brand}
          </span>
        </div>

        <p className="text-[#4b504c] text-xs leading-relaxed mb-3 line-clamp-2">
          {product.shortDescription}
        </p>

        <div className="flex gap-2">
          <Link
            href={`/products/${product.slug}`}
            className="flex-1 text-center py-2 bg-[#2c6040] hover:bg-[#1f4a30] text-white text-xs font-bold rounded-xl transition-all duration-200"
          >
            View Details
          </Link>
          <button
            onClick={() => addToEnquiry(product, 1)}
            className="p-2 bg-[#eaf1ec] hover:bg-[#e9c43f] text-[#2c6040] hover:text-[#183825] rounded-xl border border-[#2c6040]/15 transition-all"
          >
            <MessageSquare className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function ProductListCard({ product }: { product: Product }) {
  const { addToEnquiry } = useStore();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -10 }}
      className="flex gap-4 p-4 rounded-2xl border border-[#d7e1da] hover:border-[#2c6040]/40 bg-white shadow-sm hover:shadow-md transition-all duration-200"
    >
      {/* Thumbnail */}
      <div className="w-20 h-20 flex-shrink-0 rounded-xl bg-white overflow-hidden relative border border-[#e5ede7]">
        {product.images?.[0] ? (
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-contain p-1.5"
            sizes="80px"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-[#f4f7f5]">
            <div className="text-2xl opacity-30">⚡</div>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-[#1e2620] font-bold text-sm leading-snug mb-0.5 hover:text-[#2c6040] transition-colors">
              <Link href={`/products/${product.slug}`}>{product.name}</Link>
            </h3>
            <div className="flex items-center gap-3 text-xs text-[#626a64] mb-1.5">
              <span>{product.brand}</span>
              <span className="font-mono opacity-80">{product.sku}</span>
            </div>
          </div>
          <AvailabilityBadge status={product.availability} />
        </div>
        <p className="text-[#4b504c] text-xs leading-relaxed line-clamp-1 mb-2">
          {product.shortDescription}
        </p>
        {/* Quick specs */}
        <div className="flex flex-wrap gap-1.5">
          {Object.entries(product.specifications).slice(0, 4).map(([k, v]) => (
            <span key={k} className="px-1.5 py-0.5 bg-[#f4f7f5] border border-[#dce5df] rounded text-[10px] text-[#4b504c] font-mono">
              {k}: {v}
            </span>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-2 flex-shrink-0">
        <Link
          href={`/products/${product.slug}`}
          className="p-2 bg-[#2c6040] hover:bg-[#1f4a30] text-white rounded-xl transition-all"
          title="View"
        >
          <Eye className="w-4 h-4" />
        </Link>
        <button
          onClick={() => addToEnquiry(product, 1)}
          className="p-2 bg-[#eaf1ec] hover:bg-[#e9c43f] text-[#2c6040] hover:text-[#183825] rounded-xl transition-all"
          title="Enquire"
        >
          <MessageSquare className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}

// ─── Main Component ──────────────────────────────────────────
function ProductsCatalogueInner() {
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'brand' | 'availability'>('name');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [filterOpen, setFilterOpen] = useState(false);

  const brands = useMemo(() => {
    return [...new Set(PRODUCTS.map((p) => p.brand))].sort();
  }, []);

  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter((p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (selectedCategory) {
      result = result.filter((p) => p.category === selectedCategory);
    }

    if (selectedBrand) {
      result = result.filter((p) => p.brand === selectedBrand);
    }

    result.sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'brand') return a.brand.localeCompare(b.brand);
      if (sortBy === 'availability') {
        const order = { 'in-stock': 0, 'limited': 1, 'on-order': 2 };
        return order[a.availability] - order[b.availability];
      }
      return 0;
    });

    return result;
  }, [searchQuery, selectedCategory, selectedBrand, sortBy]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setSelectedBrand('');
    setSortBy('name');
  };

  const hasFilters = searchQuery || selectedCategory || selectedBrand;

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20 bg-[#f4f7f5]">
        {/* Page Header */}
        <div className="relative py-12 md:py-16 border-b border-[#d7e1da] bg-white card-facet-bg overflow-hidden">
          <div className="absolute inset-0 grid-overlay opacity-45 pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-xs text-[#626a64] mb-4">
              <Link href="/" className="hover:text-[#2c6040] font-medium transition-colors">Home</Link>
              <ChevronRight className="w-3 h-3" />
              <span className="text-[#4b504c]">Products</span>
              {selectedCategory && (
                <>
                  <ChevronRight className="w-3 h-3" />
                  <span className="text-[#2c6040] font-bold">
                    {CATEGORIES.find((c) => c.slug === selectedCategory)?.name}
                  </span>
                </>
              )}
            </div>
            <h1 className="text-3xl md:text-4xl font-black text-[#183825]">
              {selectedCategory
                ? CATEGORIES.find((c) => c.slug === selectedCategory)?.name || 'Products'
                : 'All Products'}
            </h1>
            <p className="text-[#4b504c] text-sm mt-2 font-medium">
              {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#2c6040]" />
              <input
                type="text"
                placeholder="Search products…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-10 py-3 bg-white border border-[#d7e1da] rounded-xl text-[#1e2620] text-sm placeholder-[#8c968f] focus:border-[#2c6040] transition-all"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#626a64] hover:text-[#183825] transition-colors">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Filter toggle */}
            <button
              onClick={() => setFilterOpen(!filterOpen)}
              className={cn(
                'flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-bold transition-all duration-200',
                filterOpen
                  ? 'bg-[#2c6040] text-white border-[#2c6040]'
                  : 'bg-white text-[#1e2620] border-[#d7e1da] hover:border-[#2c6040]/45'
              )}
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
              {hasFilters && (
                <span className="w-5 h-5 bg-[#e9c43f] text-[#183825] text-[10px] font-black rounded-full flex items-center justify-center">
                  {[searchQuery, selectedCategory, selectedBrand].filter(Boolean).length}
                </span>
              )}
            </button>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="px-4 py-3 bg-white border border-[#d7e1da] rounded-xl text-sm font-medium text-[#1e2620] focus:border-[#2c6040] transition-all"
            >
              <option value="name">Sort: Name</option>
              <option value="brand">Sort: Brand</option>
              <option value="availability">Sort: Availability</option>
            </select>

            {/* View Toggle */}
            <div className="flex border border-[#d7e1da] rounded-xl overflow-hidden bg-white">
              <button
                onClick={() => setViewMode('grid')}
                className={cn('p-3 transition-colors', viewMode === 'grid' ? 'bg-[#2c6040] text-white' : 'text-[#4b504c] hover:bg-[#eaf1ec]')}
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={cn('p-3 transition-colors', viewMode === 'list' ? 'bg-[#2c6040] text-white' : 'text-[#4b504c] hover:bg-[#eaf1ec]')}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Filter Panel */}
          <AnimatePresence>
            {filterOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-6 overflow-hidden"
              >
                <div className="p-5 rounded-2xl border border-[#d7e1da] bg-white shadow-sm">
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#4b504c] uppercase tracking-widest mb-2">Category</label>
                      <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="w-full px-3 py-2.5 bg-[#f8faf8] border border-[#d7e1da] rounded-xl text-sm text-[#1e2620] focus:border-[#2c6040] transition-all"
                      >
                        <option value="">All Categories</option>
                        {CATEGORIES.map((cat) => (
                          <option key={cat.id} value={cat.slug}>{cat.name}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#4b504c] uppercase tracking-widest mb-2">Brand</label>
                      <select
                        value={selectedBrand}
                        onChange={(e) => setSelectedBrand(e.target.value)}
                        className="w-full px-3 py-2.5 bg-[#f8faf8] border border-[#d7e1da] rounded-xl text-sm text-[#1e2620] focus:border-[#2c6040] transition-all"
                      >
                        <option value="">All Brands</option>
                        {brands.map((b) => (
                          <option key={b} value={b}>{b}</option>
                        ))}
                      </select>
                    </div>

                    {hasFilters && (
                      <div className="flex items-end">
                        <button
                          onClick={clearFilters}
                          className="flex items-center gap-2 px-4 py-2.5 text-red-600 border border-red-200 rounded-xl hover:bg-red-50 transition-all text-sm font-semibold"
                        >
                          <X className="w-3.5 h-3.5" /> Clear Filters
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex gap-8">
            {/* Category Sidebar */}
            <aside className="hidden lg:block w-56 flex-shrink-0">
              <div className="sticky top-28 bg-white border border-[#d7e1da] rounded-2xl p-4 shadow-sm">
                <h3 className="text-[#183825] font-black text-xs uppercase tracking-widest mb-3 px-2">Categories</h3>
                <div className="space-y-1">
                  <button
                    onClick={() => setSelectedCategory('')}
                    className={cn(
                      'w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150',
                      !selectedCategory ? 'bg-[#2c6040] text-white font-bold' : 'text-[#4b504c] hover:text-[#2c6040] hover:bg-[#eaf1ec]'
                    )}
                  >
                    All Products
                    <span className="float-right text-xs opacity-75">{PRODUCTS.length}</span>
                  </button>
                  {CATEGORIES.map((cat) => {
                    const count = PRODUCTS.filter((p) => p.category === cat.slug).length;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.slug)}
                        className={cn(
                          'w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150',
                          selectedCategory === cat.slug
                            ? 'bg-[#2c6040] text-white font-bold'
                            : 'text-[#4b504c] hover:text-[#2c6040] hover:bg-[#eaf1ec]'
                        )}
                      >
                        {cat.name}
                        <span className="float-right text-xs opacity-75">{count}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </aside>

            {/* Product Results */}
            <div className="flex-1 min-w-0">
              {filteredProducts.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-20 bg-white rounded-3xl border border-[#d7e1da]"
                >
                  <Package className="w-12 h-12 text-[#2c6040]/30 mx-auto mb-4" />
                  <h3 className="text-[#183825] font-bold text-lg mb-2">No products found</h3>
                  <p className="text-[#626a64] text-sm mb-6">
                    Try adjusting your search or filter criteria.
                  </p>
                  <button
                    onClick={clearFilters}
                    className="px-6 py-2.5 bg-[#2c6040] hover:bg-[#1f4a30] text-white font-bold rounded-xl transition-all"
                  >
                    Clear Filters
                  </button>
                </motion.div>
              ) : viewMode === 'grid' ? (
                <motion.div layout className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                  <AnimatePresence mode="popLayout">
                    {filteredProducts.map((product) => (
                      <ProductGridCard key={product.id} product={product} />
                    ))}
                  </AnimatePresence>
                </motion.div>
              ) : (
                <motion.div layout className="space-y-3">
                  <AnimatePresence mode="popLayout">
                    {filteredProducts.map((product) => (
                      <ProductListCard key={product.id} product={product} />
                    ))}
                  </AnimatePresence>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#f4f7f5]">
          <div className="w-8 h-8 border-2 border-[#2c6040]/20 border-t-[#2c6040] rounded-full animate-spin" />
        </div>
      }
    >
      <ProductsCatalogueInner />
    </Suspense>
  );
}
