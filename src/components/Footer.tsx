import React from 'react';
import { ExternalLink, Lock } from 'lucide-react';
import { Logo } from './Logo';
import { PaymentConfig } from '../types';

interface FooterProps {
  paymentConfig: PaymentConfig;
  onOpenAdmin: () => void;
}

const POPULAR_LINKS = [
  { label: 'Paket Starter UMKM', href: '#paket' },
  { label: 'Paket Edukasi / Kreator', href: '#paket' },
  { label: 'Paket Bisnis Aktif (8 Video)', href: '#paket' },
  { label: 'Maskot 3D Eksklusif', href: '#paket' },
];

export const Footer: React.FC<FooterProps> = ({ paymentConfig, onOpenAdmin }) => {
  const waHref = `https://wa.me/${paymentConfig.whatsappNumber}`;

  return (
    <footer className="bg-[#090D16] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 border-b border-[#1F2937] pb-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Kolom 1: Brand & Deskripsi */}
          <div className="lg:col-span-4">
            <Logo size="sm" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9CA3AF]">
              <strong className="font-semibold text-[#F9FAFB]">
                NJR Motion — Bagian dari NJR Cell (Ciherang &amp; Sukajadi, Ciamis)
              </strong>
              . Studio animasi edukasi &amp; promosi 3D maskot untuk membantu UMKM dan kreator tampil
              lebih dipercaya di media sosial.
            </p>
          </div>

          {/* Kolom 2: Navigasi Menu */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-wider text-[#F9FAFB]">NAVIGASI</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#9CA3AF]">
              <li>
                <a href="#beranda" className="hover:text-[#39FF14] transition-colors">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#solusi" className="hover:text-[#39FF14] transition-colors">
                  Solusi UMKM
                </a>
              </li>
              <li>
                <a href="#portofolio" className="hover:text-[#39FF14] transition-colors">
                  Portofolio
                </a>
              </li>
              <li>
                <a href="#paket" className="hover:text-[#39FF14] transition-colors">
                  Paket Layanan
                </a>
              </li>
              <li>
                <a href="#pembayaran" className="hover:text-[#39FF14] transition-colors">
                  Cara Order
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#39FF14] transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Kolom 3: Paket Populer */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#F9FAFB]">PAKET POPULER</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#9CA3AF]">
              {POPULAR_LINKS.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="hover:text-[#39FF14] transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom 4: Kontak & Tautan Resmi */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#F9FAFB]">
              KONTAK &amp; TAUTAN
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#9CA3AF]">
              <li>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono tabular-nums hover:text-[#39FF14] transition-colors"
                >
                  <span>WhatsApp {paymentConfig.whatsappDisplay}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://njrcell.web.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#39FF14] transition-colors"
                >
                  <span>njrcell.web.id</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/@njrbisa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#39FF14] transition-colors"
                >
                  <span>YouTube NjR Bisa</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Secret Unlabeled Lock Icon */}
        <div className="mt-8 flex items-center justify-between gap-4 text-xs text-[#9CA3AF]">
          <p>© {new Date().getFullYear()} NJR Motion · Ekosistem NJR Cell, Ciamis, Jawa Barat.</p>

          <button
            type="button"
            onClick={onOpenAdmin}
            aria-label="Portal Pengelola"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#9CA3AF]/45 transition-colors hover:bg-[#111827] hover:text-[#39FF14] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39FF14]"
          >
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};
