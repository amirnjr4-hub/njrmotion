import React, { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { Logo } from './Logo';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: '#beranda', label: 'Beranda' },
  { href: '#portofolio', label: 'Portofolio' },
  { href: '#paket', label: 'Paket Layanan' },
  { href: '#pembayaran', label: 'Cara Order & Pembayaran' },
];

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onOpenCart }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#1F2937] bg-[#090D16]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:gap-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#beranda"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39FF14] rounded-lg"
        >
          <Logo size="sm" />
        </a>

        {/* Zone 2: Desktop concise nav links */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#9CA3AF]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 text-[#9CA3AF] transition-colors duration-150 hover:text-[#F9FAFB] focus-visible:outline-none focus-visible:text-[#39FF14]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 rounded-lg bg-[#39FF14] px-3.5 py-2 text-xs sm:text-sm font-bold text-[#090D16] transition-transform duration-150 hover:brightness-105 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer neon-glow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39FF14] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090D16]"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Keranjang Pesanan</span>
            <span className="inline-flex min-w-[1.35rem] items-center justify-center rounded-md bg-[#090D16] px-1.5 py-0.5 font-mono text-xs font-semibold tabular-nums text-[#39FF14]">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#1F2937] bg-[#111827] text-[#F9FAFB] transition-colors hover:border-[#39FF14]/50 lg:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navigasi Mobile"
          className="border-t border-[#1F2937] bg-[#090D16] px-4 py-3 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#9CA3AF] transition-colors hover:bg-[#111827] hover:text-[#F9FAFB]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
