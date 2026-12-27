import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getProductBySlug, getProductsByCategory, PRODUCTS } from '@/data/products';
import ProductDetailClient from './ProductDetailClient';

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: 'Product Not Found' };
  return {
    title: `${product.name} | Prakash Electrical`,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getProductsByCategory(product.category)
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 bg-[#f4f7f5]">
        {/* Breadcrumb */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-2 text-xs text-[#626a64]">
            <Link href="/" className="hover:text-[#2c6040] font-medium transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <Link href="/products" className="hover:text-[#2c6040] font-medium transition-colors">Products</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-[#183825] font-semibold truncate max-w-xs">{product.name}</span>
          </div>
        </div>

        <ProductDetailClient product={product} related={related} />
      </main>
      <Footer />
    </>
  );
}
