import Link from 'next/link';
import { Home, ArrowLeft } from 'lucide-react';
import PrakashLogo from '@/components/PrakashLogo';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#f4f7f5] card-facet-bg flex items-center justify-center px-4">
      <div className="text-center max-w-md bg-white border border-[#d7e1da] rounded-3xl p-10 shadow-[0_16px_48px_rgba(24,56,37,0.08)]">
        <div className="flex justify-center mb-6">
          <PrakashLogo variant="light" markOnly className="h-16 w-auto" />
        </div>

        <div className="text-[76px] font-black text-[#2c6040] leading-none mb-2">
          404
        </div>
        <div className="h-1 w-16 bg-[#e9c43f] mx-auto rounded-full mb-5" />

        <h1 className="text-[#183825] font-black text-2xl mb-3">Page Not Found</h1>
        <p className="text-[#4b504c] text-sm leading-relaxed mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Head back to explore our electrical &amp; industrial supply catalogue.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#2c6040] text-white font-bold rounded-xl hover:bg-[#1f4a30] transition-all"
          >
            <Home className="w-4 h-4 text-[#f2ce47]" /> Go Home
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#e9c43f] text-[#183825] font-bold rounded-xl hover:bg-[#f2ce47] transition-all"
          >
            <ArrowLeft className="w-4 h-4" /> Browse Products
          </Link>
        </div>
      </div>
    </div>
  );
}
