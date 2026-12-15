import React, { useState } from 'react';
import { Check, Plus, ShoppingBag } from 'lucide-react';
import { CartItem, PackageCategory, ServicePackage } from '../types';
import { formatRupiah } from '../utils/format';

interface PackagesSectionProps {
  packages: ServicePackage[];
  cart: CartItem[];
  onSelectPackage: (pkg: ServicePackage) => void;
}

type FilterOption = 'Semua Paket' | PackageCategory;

const FILTER_TABS: FilterOption[] = [
  'Semua Paket',
  'Paket Satuan',
  'Paket Bulanan UMKM',
  'Add-On & Aset',
  'Website & Bundling',
];

export const PackagesSection: React.FC<PackagesSectionProps> = ({
  packages,
  cart,
  onSelectPackage,
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('Semua Paket');

  const filteredPackages =
    activeFilter === 'Semua Paket'
      ? packages
      : packages.filter((pkg) => pkg.category === activeFilter);

  const getCartQuantity = (id: string): number => {
    const found = cart.find((c) => c.pkg.id === id);
    return found ? found.quantity : 0;
  };

  return (
    <section id="paket" className="border-b border-[#1F2937] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#39FF14]">
              KATALOG PAKET LAYANAN
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F9FAFB] sm:text-4xl [text-wrap:balance]">
              Pilih Paket Produksi Video &amp; Website Usaha
            </h2>
            <p className="mt-3 text-base text-[#9CA3AF]">
              Tersedia paket satuan untuk uji coba promosi, paket bulanan rutin untuk UMKM aktif,
              aset maskot 3D eksklusif, hingga pembuatan Website &amp; Bundling siap pakai.
            </p>
          </div>

          {/* Interactive Filter Segmented Tabs */}
          <div
            role="tablist"
            aria-label="Filter kategori paket layanan"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#1F2937] bg-[#111827] p-1.5 self-start"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39FF14] ${
                    isActive
                      ? 'bg-[#39FF14] text-[#090D16]'
                      : 'text-[#9CA3AF] hover:bg-[#090D16]/60 hover:text-[#F9FAFB]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Packages Grid */}
        {filteredPackages.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#1F2937] bg-[#111827] p-10 text-center">
            <p className="text-sm text-[#9CA3AF]">
              Belum ada paket layanan pada kategori ini.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredPackages.map((pkg) => {
              const inCartQty = getCartQuantity(pkg.id);
              const isFeatured =
                pkg.highlight === 'Rekomendasi UMKM Serius' ||
                pkg.highlight === 'Paket Komplit Paling Laris' ||
                pkg.highlight === 'Terlaris';

              return (
                <article
                  key={pkg.id}
                  className={`flex flex-col justify-between rounded-2xl border bg-[#111827] p-6 transition-colors duration-150 ${
                    isFeatured
                      ? 'border-[#39FF14]/60 shadow-[0_0_24px_rgba(57,255,20,0.08)]'
                      : 'border-[#1F2937] hover:border-[#39FF14]/35'
                  }`}
                >
                  <div>
                    {/* Zero-pill metadata line */}
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#9CA3AF]">
                      <span>{pkg.category}</span>
                      {pkg.highlight && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#39FF14]">{pkg.highlight}</span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-2.5 font-display text-lg font-bold leading-snug text-[#F9FAFB] sm:text-xl">
                      {pkg.title}
                    </h3>

                    <div className="mt-3.5 flex items-baseline gap-2 border-b border-[#1F2937] pb-4">
                      <span className="font-mono text-2xl font-semibold tabular-nums text-[#39FF14]">
                        {formatRupiah(pkg.price)}
                      </span>
                      <span className="text-xs text-[#9CA3AF]">
                        · DP 50% ({formatRupiah(Math.round(pkg.price / 2))})
                      </span>
                    </div>

                    <p className="mt-3.5 text-sm leading-relaxed text-[#9CA3AF]">
                      {pkg.description}
                    </p>

                    {pkg.benefits && pkg.benefits.length > 0 && (
                      <ul className="mt-4 space-y-2">
                        {pkg.benefits.map((benefit) => (
                          <li
                            key={benefit}
                            className="flex items-start gap-2 text-xs leading-relaxed text-[#F9FAFB]/90 sm:text-sm"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#39FF14]"
                              aria-hidden="true"
                            />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-6 pt-2">
                    <button
                      type="button"
                      onClick={() => onSelectPackage(pkg)}
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39FF14] ${
                        isFeatured || inCartQty > 0
                          ? 'bg-[#39FF14] text-[#090D16] hover:brightness-105'
                          : 'border border-[#39FF14]/50 bg-[#090D16] text-[#39FF14] hover:bg-[#39FF14] hover:text-[#090D16]'
                      }`}
                    >
                      {inCartQty > 0 ? (
                        <>
                          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Pilih Paket ({inCartQty} di Keranjang)</span>
                          <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Pilih Paket</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
